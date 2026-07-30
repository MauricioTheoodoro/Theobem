export const whatsappUrl = process.env.NEXT_PUBLIC_WHATSAPP_URL || "http://wa.me/5581983109982";

export const navigation = [
  ["Início", "/"], ["Como funciona", "/como-funciona"], ["Para síndicos", "/para-sindicos"],
  ["Para moradores", "/para-moradores"], ["Sobre", "/sobre"], ["FAQ", "/faq"], ["Contato", "/contato"],
] as const;

export const benefits = [
  ["24h", "Funcionamento 24 horas", "A conveniência acompanha o ritmo de cada morador."],
  ["↗", "A poucos passos de casa", "Compras essenciais sem sair do condomínio."],
  ["◎", "Compra autônoma", "Uma experiência simples, fluida e independente."],
  ["◌", "Operação acompanhada", "Rotina de monitoramento, abastecimento e reposição."],
  ["⌁", "Economia de tempo", "Mais tempo para o que realmente importa."],
  ["◇", "Experiência moderna", "Tecnologia e cuidado em cada detalhe."],
] as const;

export const steps = [
  ["01", "Implantação", "Avaliamos o condomínio e planejamos a unidade para o espaço disponível."],
  ["02", "Abastecimento", "A TheoBem organiza o mix e cuida da rotina de reposição."],
  ["03", "Compra autônoma", "O morador escolhe o que precisa e conclui a compra com praticidade."],
  ["04", "Acompanhamento", "A operação é acompanhada para manter a experiência organizada."],
] as const;

export const dailyMoments = [
  ["07:12", "O café acabou", "O começo do dia não precisa esperar."],
  ["19:48", "Chegou tarde", "Aquela compra rápida continua lá embaixo."],
  ["22:36", "Visita inesperada", "Lanches e bebidas a poucos passos do elevador."],
] as const;

export const videos = [
  ["Experiência dos moradores", "A rotina com uma TheoBem", "01:20"],
  ["Como funciona", "Uma compra simples e autônoma", "00:45"],
  ["Bemzinho explica", "Como nasce uma nova unidade", "01:05"],
] as const;

export const metrics = [
  ["Condomínio Opera Classic", "Condomínios atendidos", true],
  ["360", "Moradores impactados", true],
  ["8 mil+ itens vendidos", "Produtos comercializados", true],
  ["Região Metropolitana de Recife", "Cidades atendidas", true],
] as const;

export const pageContent: Record<string, {eyebrow: string; title: string; intro: string}> = {
  "como-funciona": { eyebrow: "DA AVALIAÇÃO À ROTINA", title: "Simples para o condomínio. Natural para o morador.", intro: "A TheoBem cuida do planejamento, implantação e acompanhamento para transformar um espaço em conveniência todos os dias." },
  "para-sindicos": { eyebrow: "PARA SÍNDICOS E GESTORES", title: "Um novo diferencial para o seu condomínio.", intro: "Leve tecnologia, praticidade e uma experiência mais moderna para os moradores." },
  "para-moradores": { eyebrow: "PARA MORADORES", title: "Tudo o que você precisa, a poucos passos do elevador.", intro: "Da primeira xícara de café à compra de última hora: conveniência dentro do seu condomínio." },
  "sobre": { eyebrow: "SOBRE A THEOBEM", title: "Tecnologia que aproxima o essencial.", intro: "Criamos minimercados autônomos com uma operação próxima, organizada e pensada para o bem-estar no condomínio." },
  "faq": { eyebrow: "PERGUNTAS FREQUENTES", title: "Respostas claras para decidir com tranquilidade.", intro: "Conheça os pontos principais sobre avaliação, implantação e operação de uma TheoBem." },
  "contato": { eyebrow: "FALE COM A THEOBEM", title: "Vamos conversar sobre o seu condomínio?", intro: "Conte um pouco sobre o espaço e nossa equipe poderá conduzir uma avaliação inicial." },
  "solicitar-proposta": { eyebrow: "AVALIAÇÃO COMERCIAL", title: "O próximo passo começa aqui.", intro: "Preencha as informações para que a equipe TheoBem conheça o perfil do seu condomínio." },
  "privacidade": { eyebrow: "PRIVACIDADE", title: "Seus dados merecem cuidado.", intro: "Saiba como a TheoBem coleta, utiliza, protege e armazena os dados pessoais tratados em seus canais digitais." },
  "termos": { eyebrow: "TERMOS", title: "Transparência em cada interação.", intro: "Esta página está preparada para receber os termos de uso oficiais da TheoBem antes da publicação definitiva." },
  "obrigado": { eyebrow: "RECEBEMOS SEUS DADOS", title: "Obrigado por conversar com a TheoBem.", intro: "A equipe poderá analisar as informações enviadas e entrar em contato pelo canal indicado." },
};
