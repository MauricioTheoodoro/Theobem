import { env } from "cloudflare:workers";

type Proposal = {
  units?: string;
  residents?: string;
  space?: string;
  city?: string;
  condo?: string;
  name?: string;
  phone?: string;
  email?: string;
  admin?: string;
  time?: string;
  consent?: boolean;
  company?: string;
};

type RuntimeEnv = {
  DB?: {
    prepare(query: string): {
      bind(...values: unknown[]): { run(): Promise<unknown> };
      run(): Promise<unknown>;
    };
  };
  RESEND_API_KEY?: string;
  LEADS_TO_EMAIL?: string;
  LEADS_FROM_EMAIL?: string;
};

const escapeHtml = (value: unknown) =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

async function sendEmail(
  apiKey: string,
  payload: {
    from: string;
    to: string[];
    subject: string;
    html: string;
    reply_to?: string;
  },
) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "User-Agent": "theobem-site/1.0",
    },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Resend ${response.status}: ${detail.slice(0, 300)}`);
  }
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Proposal | null;
  if (!body) {
    return Response.json({ ok: false, message: "Dados inválidos." }, { status: 400 });
  }

  // Bots tend to fill this field, which is visually hidden from real visitors.
  if (body.company) {
    return Response.json({ ok: true, message: "Solicitação recebida." });
  }

  const units = Number(body.units);
  const residents = body.residents ? Number(body.residents) : null;
  const email = body.email?.trim().toLowerCase() ?? "";
  const required = [
    Number.isInteger(units) && units > 0,
    Boolean(body.space?.trim()),
    Boolean(body.city?.trim()),
    Boolean(body.condo?.trim()),
    Boolean(body.name?.trim()),
    Boolean(body.phone?.trim()),
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
    body.consent === true,
  ];
  if (required.some((valid) => !valid)) {
    return Response.json(
      { ok: false, message: "Revise os campos obrigatórios antes de enviar." },
      { status: 400 },
    );
  }

  const runtime = env as unknown as RuntimeEnv;
  if (!runtime.DB || !runtime.RESEND_API_KEY) {
    return Response.json(
      {
        ok: false,
        message:
          "O envio está temporariamente indisponível. Tente novamente em instantes.",
      },
      { status: 503 },
    );
  }

  const id = crypto.randomUUID();
  await runtime.DB.prepare(`
    CREATE TABLE IF NOT EXISTS proposal_leads (
      id TEXT PRIMARY KEY,
      created_at INTEGER NOT NULL,
      units INTEGER NOT NULL,
      residents INTEGER,
      space TEXT NOT NULL,
      city TEXT NOT NULL,
      condominium TEXT NOT NULL,
      contact_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      administrator TEXT,
      preferred_time TEXT,
      consent INTEGER NOT NULL,
      notification_status TEXT NOT NULL DEFAULT 'pending'
    )
  `).run();
  await runtime.DB.prepare(`
    INSERT INTO proposal_leads (
      id, created_at, units, residents, space, city, condominium,
      contact_name, phone, email, administrator, preferred_time, consent,
      notification_status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)
    .bind(
      id,
      Date.now(),
      units,
      Number.isFinite(residents) ? residents : null,
      body.space!.trim(),
      body.city!.trim(),
      body.condo!.trim(),
      body.name!.trim(),
      body.phone!.trim(),
      email,
      body.admin?.trim() || null,
      body.time?.trim() || null,
      1,
      "pending",
    )
    .run();

  const from =
    runtime.LEADS_FROM_EMAIL || "TheoBem <solicitacoes@theobem.com.br>";
  const recipient = runtime.LEADS_TO_EMAIL || "contato@theobem.com.br";
  const rows = [
    ["Condomínio", body.condo],
    ["Cidade", body.city],
    ["Unidades", units],
    ["Moradores estimados", residents || "Não informado"],
    ["Espaço disponível", body.space],
    ["Nome", body.name],
    ["Telefone", body.phone],
    ["E-mail", email],
    ["Administradora", body.admin || "Não informada"],
    ["Melhor horário", body.time || "Não informado"],
  ]
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-weight:700">${escapeHtml(label)}</td><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb">${escapeHtml(value)}</td></tr>`,
    )
    .join("");

  try {
    await Promise.all([
      sendEmail(runtime.RESEND_API_KEY, {
        from,
        to: [recipient],
        reply_to: email,
        subject: `Nova solicitação — ${body.condo!.trim()}`,
        html: `<div style="font-family:Arial,sans-serif;color:#17351f;max-width:680px"><h1>Nova solicitação de avaliação</h1><p>Um síndico preencheu o formulário comercial da TheoBem.</p><table style="width:100%;border-collapse:collapse">${rows}</table><p style="color:#6b7280;font-size:12px">Protocolo: ${id}</p></div>`,
      }),
      sendEmail(runtime.RESEND_API_KEY, {
        from,
        to: [email],
        reply_to: recipient,
        subject: "Recebemos sua solicitação — TheoBem",
        html: `<div style="font-family:Arial,sans-serif;color:#17351f;max-width:620px"><h1>Olá, ${escapeHtml(body.name)}!</h1><p>Recebemos as informações do condomínio <strong>${escapeHtml(body.condo)}</strong>.</p><p>A equipe TheoBem fará uma avaliação inicial e entrará em contato pelos dados informados.</p><p>Obrigado pelo interesse em levar mais praticidade aos moradores.</p><p><strong>Equipe TheoBem</strong><br><a href="mailto:${recipient}">${recipient}</a></p><p style="color:#6b7280;font-size:12px">Protocolo: ${id}</p></div>`,
      }),
    ]);
    await runtime.DB.prepare(
      "UPDATE proposal_leads SET notification_status = ? WHERE id = ?",
    )
      .bind("sent", id)
      .run();
  } catch (error) {
    console.error("Falha no envio da proposta", error);
    await runtime.DB.prepare(
      "UPDATE proposal_leads SET notification_status = ? WHERE id = ?",
    )
      .bind("failed", id)
      .run();
    return Response.json(
      {
        ok: false,
        message:
          "Seus dados foram registrados, mas o e-mail não pôde ser enviado agora. A equipe TheoBem fará o acompanhamento.",
      },
      { status: 502 },
    );
  }

  return Response.json({
    ok: true,
    message:
      "Solicitação enviada! Você receberá uma confirmação por e-mail e a equipe TheoBem entrará em contato.",
  });
}
