"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { benzinhoFlows } from "@/data/benzinho-flows";
import { faqs } from "@/data/faqs";
import { hotspots } from "@/data/hotspots";
import { benefits, dailyMoments, metrics, navigation, pageContent, steps, videos, whatsappUrl } from "@/data/site-content";

function Arrow() { return <span aria-hidden="true">↗</span>; }

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const fn = () => setScrolled(window.scrollY > 20); fn(); addEventListener("scroll", fn, {passive:true}); return () => removeEventListener("scroll", fn); }, []);
  return <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
    <Link href="#conteudo" className="skip-link">Pular para o conteúdo</Link>
    <nav className="nav" aria-label="Principal">
      <Link href="/" className="brand" aria-label="TheoBem — início"><Image unoptimized src="/brand/theobem-logo.png" alt="TheoBem" width={140} height={90} priority /></Link>
      <div className={`nav-links ${open ? "is-open" : ""}`}>
        {navigation.map(([label, href]) => <Link href={href} key={href} onClick={() => setOpen(false)}>{label}</Link>)}
        <Link className="button button--lime mobile-proposal" href="/solicitar-proposta">Solicitar proposta</Link>
      </div>
      <Link className="button button--lime desktop-proposal" href="/solicitar-proposta">Solicitar proposta <Arrow /></Link>
      <button className="menu-button" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} onClick={() => setOpen(!open)}><span/><span/></button>
    </nav>
  </header>;
}

export function Footer() {
  return <footer className="footer"><div className="footer-top">
    <div><Image unoptimized src="/brand/theobem-logo.png" alt="TheoBem" width={170} height={110}/><p>Praticidade para moradores.<br/>Tranquilidade para a gestão.</p></div>
    <div><h3>Explore</h3>{navigation.slice(1).map(([l,h]) => <Link href={h} key={h}>{l}</Link>)}</div>
    <div><h3>Converse</h3><Link href="/solicitar-proposta">Solicitar avaliação</Link><a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a><Link href="/privacidade">Privacidade</Link><Link href="/termos">Termos</Link></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} TheoBem</span><span>Pensando no seu bem-estar.</span></div></footer>;
}

function SectionTitle({eyebrow, title, text, light=false}:{eyebrow:string;title:string;text?:string;light?:boolean}) {
  return <div className={`section-heading ${light ? "light" : ""}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-ambient"/><div className="hero-grain"/>
    <div className="hero-content"><div className="hero-copy"><span className="eyebrow light">MINIMERCADO AUTÔNOMO NO SEU CONDOMÍNIO</span><h1 id="hero-title">O mercado do seu condomínio.<br/><em>Aberto 24 horas.</em></h1><p>Tudo o que o morador precisa, a poucos passos do elevador.</p><div className="actions"><Link className="button button--lime" href="/solicitar-proposta">Avaliar meu condomínio <Arrow /></Link><a className="button button--glass" href="#como-funciona">Entender em 1 minuto</a></div><span className="hero-proof">Operação acompanhada pela TheoBem · Compra autônoma</span></div>
      <div className="hero-visual"><Image unoptimized src="/stores/theobem-store-hero.jpg" alt="Prateleiras abastecidas de uma unidade TheoBem" fill priority sizes="(max-width: 700px) 100vw, 52vw" className="hero-image"/><div className="hero-visual-shade"/><Image unoptimized className="hero-mascot" src="/mascot/benzinho-main.png" alt="Bemzinho apresenta uma unidade TheoBem" width={310} height={540}/><button className="video-teaser" onClick={() => document.getElementById("videos")?.scrollIntoView({behavior:"smooth"})} aria-label="Ir para a galeria de vídeos"><span className="play">▶</span><span><b>Veja por dentro</b><small>Conheça a experiência TheoBem</small></span></button><span className="visual-caption">UNIDADE THEOBEM · EXPERIÊNCIA REAL</span></div>
    </div>
    <div className="benefit-strip">{["Aberto 24 horas","Compra autônoma","Operação acompanhada","Tecnologia","Mais praticidade"].map((x,i)=><span key={x}><i>{String(i+1).padStart(2,"0")}</i>{x}</span>)}</div>
    <a href="#cotidiano" className="scroll-cue" aria-label="Rolar para a próxima seção">Descubra a experiência <b>↓</b></a>
  </section>;
}

function DailyMoments() { return <section id="cotidiano" className="section moments"><SectionTitle eyebrow="A VIDA ACONTECE" title="Resolveu. Sem sair de casa." text="O essencial disponível no ritmo do morador."/><div className="moment-grid">{dailyMoments.map(([time,title,text],i)=><article className="moment-card" key={time}><Image unoptimized src={i===0?"/stores/theobem-store-detail.jpg":i===1?"/stores/theobem-store-entry.jpg":"/stores/theobem-store-snacks.jpg"} alt="Detalhe de uma unidade TheoBem" fill sizes="(max-width: 760px) 100vw, 33vw"/><div/><span>{time}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section> }

function HowItWorks() { return <section id="como-funciona" className="section section--dark"><SectionTitle light eyebrow="COMO FUNCIONA" title="Simples, inteligente e eficiente." text="Da avaliação à rotina da unidade, a TheoBem acompanha cada etapa."/><div className="steps">{steps.map(([n,t,d])=><article key={n}><span>{n}</span><div className="step-icon">{n==="01"?"⌂":n==="02"?"▦":n==="03"?"◎":"◉"}</div><h3>{t}</h3><p>{d}</p></article>)}</div><Link className="text-link" href="/como-funciona">Conheça todas as etapas <Arrow /></Link></section> }

function StoreExplorer() {
  const [active,setActive]=useState<number|null>(null);
  useEffect(()=>{ const fn=(e:KeyboardEvent)=>{if(e.key==="Escape")setActive(null)};addEventListener("keydown",fn);return()=>removeEventListener("keydown",fn)},[]);
  return <section className="section explorer"><SectionTitle eyebrow="EXPLORE UMA THEOBEM POR DENTRO" title="Tudo tem seu lugar. E tudo fica perto." text="Selecione os pontos para conhecer detalhes da experiência."/><div className="explorer-frame"><Image unoptimized src="/stores/theobem-store-hero.jpg" alt="Interior abastecido da TheoBem com pontos interativos" fill sizes="100vw"/>{hotspots.map((h,i)=><button key={h.title} className={`hotspot ${active===i?"active":""}`} style={{left:`${h.x}%`,top:`${h.y}%`}} onClick={()=>setActive(active===i?null:i)} aria-label={`${h.title}: ${h.description}`}><span>{i+1}</span>{active===i&&<b role="tooltip"><strong>{h.title}</strong><small>{h.description}</small></b>}</button>)}</div></section>
}

function ImmersiveAndCompare() {
  const [tour,setTour]=useState(false); const [split,setSplit]=useState(52); const dialog=useRef<HTMLDivElement>(null);
  useEffect(()=>{if(!tour)return;const fn=(e:KeyboardEvent)=>{if(e.key==="Escape")setTour(false)};addEventListener("keydown",fn);dialog.current?.focus();return()=>removeEventListener("keydown",fn)},[tour]);
  return <><section className="section tour"><div className="tour-copy"><SectionTitle light eyebrow="TOUR 360°" title="Entre e conheça cada detalhe" text="Explore uma unidade TheoBem e veja como tecnologia, organização e conveniência fazem parte da experiência."/><button className="button button--lime" onClick={()=>setTour(true)}>Fazer tour 360° <Arrow /></button></div><Image unoptimized src="/stores/theobem-store-detail.jpg" fill alt="Detalhe da unidade TheoBem" sizes="100vw"/></section>
    <section className="section compare"><SectionTitle eyebrow="ANTES & DEPOIS" title={"Transformamos espaços.\nTransformamos experiências."}/><div className="compare-box"><Image unoptimized src="/stores/theobem-store-entry.jpg" fill alt="Espaço depois da implantação da TheoBem"/><div className="compare-before" style={{width:`${split}%`}}><div className="empty-space"/><span>ANTES · espaço disponível</span></div><span className="after-label">DEPOIS · THEOBEM</span><input aria-label="Comparar antes e depois" type="range" min="8" max="92" value={split} onChange={e=>setSplit(Number(e.target.value))}/><i style={{left:`${split}%`}}>↔</i></div></section>
    {tour&&<div className="modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setTour(false)}}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="tour-title" tabIndex={-1} ref={dialog}><button className="modal-close" onClick={()=>setTour(false)} aria-label="Fechar">×</button><Image unoptimized src="/stores/theobem-store-hero.jpg" fill alt="Demonstração visual da unidade TheoBem"/><div><span className="eyebrow light">DEMONSTRAÇÃO</span><h2 id="tour-title">Tour 360° em preparação</h2><p>Este espaço está preparado para receber um panorama oficial, Kuula, Matterport ou iframe autorizado. A imagem atual é apenas uma demonstração identificada.</p></div></div></div>}</>;
}

function Benefits() { return <section className="section benefits-section"><SectionTitle eyebrow="CONVENIÊNCIA COM PROPÓSITO" title="Mais praticidade. Todos os dias."/><div className="benefit-grid">{benefits.map(([icon,title,text])=><article key={title}><span>{icon}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section> }

function AudienceSplit() { return <section className="audience"><article><Image unoptimized src="/stores/theobem-store-entry.jpg" fill alt="Morador utilizando uma unidade TheoBem"/><div/><span className="eyebrow light">PARA A GESTÃO</span><h2>Um diferencial que cabe na rotina do condomínio.</h2><p>Implantação planejada, operação acompanhada e mais conveniência para todos.</p><Link className="button button--glass" href="/para-sindicos">Visão para síndicos <Arrow /></Link></article><article><Image unoptimized src="/stores/theobem-store-snacks.jpg" fill alt="Produtos disponíveis na TheoBem"/><div/><span className="eyebrow light">PARA QUEM MORA</span><h2>A compra que faltou está logo ali.</h2><p>Conforto, autonomia e disponibilidade para os imprevistos do dia.</p><Link className="button button--glass" href="/para-moradores">Experiência dos moradores <Arrow /></Link></article></section> }

function PhoneInput({value,onChange}:{value:string;onChange:(v:string)=>void}) { const mask=(v:string)=>{const n=v.replace(/\D/g,"").slice(0,11);return n.length>10?n.replace(/(\d{2})(\d{5})(\d{0,4})/,"($1) $2-$3"):n.replace(/(\d{2})(\d{4})(\d{0,4})/,"($1) $2-$3")};return <input required inputMode="tel" value={value} onChange={e=>onChange(mask(e.target.value))} placeholder="(00) 00000-0000"/> }

export function Simulator({compact=false}:{compact?:boolean}) {
  const [step,setStep]=useState(0); const [status,setStatus]=useState(""); const [phone,setPhone]=useState("");
  const [data,setData]=useState({units:"",space:"",city:"",name:"",email:"",condo:"",residents:"",admin:"",time:"",consent:false,company:""});
  const update=(k:string,v:string|boolean)=>setData({...data,[k]:v});
  const next=()=>{if(step===0&&!data.units||step===1&&!data.space||step===2&&!data.city){setStatus("Preencha esta informação para continuar.");return}setStatus("");setStep(Math.min(step+1,3))};
  const submit=async(e:React.FormEvent)=>{e.preventDefault();if(!data.consent){setStatus("Confirme o consentimento para enviar.");return}setStatus("Enviando…");await new Promise(r=>setTimeout(r,650));setStatus("Obrigado! Com essas informações, a equipe TheoBem poderá realizar uma avaliação inicial do condomínio.")};
  return <section id="simulador" className={compact?"simulator compact":"section simulator"}><div className="simulator-host"><Image unoptimized src="/mascot/benzinho-main.png" alt="Bemzinho, anfitrião digital da TheoBem" width={300} height={520}/><span className="eyebrow light">AVALIAÇÃO INICIAL · CERCA DE 2 MINUTOS</span><h2>Vamos conhecer seu condomínio?</h2><p>Poucas perguntas. Nenhuma aprovação automática. A equipe avalia cada implantação com cuidado.</p></div><form onSubmit={submit} className="simulator-form" noValidate><div className="progress"><span style={{width:`${(step+1)*25}%`}}/></div><small>ETAPA {step+1} DE 4 · SUAS INFORMAÇÕES FICAM PROTEGIDAS</small>
    {step===0&&<fieldset><legend>Primeiro, quantas unidades existem no condomínio?</legend><label>Quantidade de unidades<input type="number" min="1" value={data.units} onChange={e=>update("units",e.target.value)} placeholder="Ex.: 120"/></label><label>Moradores estimados<input type="number" min="1" value={data.residents} onChange={e=>update("residents",e.target.value)} placeholder="Ex.: 360"/></label></fieldset>}
    {step===1&&<fieldset><legend>Ótimo. Existe algum espaço disponível para implantação?</legend><div className="choice-row">{["Sim","Ainda não sei","Não definido"].map(x=><button type="button" className={data.space===x?"selected":""} onClick={()=>update("space",x)} key={x}>{x}</button>)}</div></fieldset>}
    {step===2&&<fieldset><legend>Em qual cidade o condomínio está localizado?</legend><label>Cidade<input value={data.city} onChange={e=>update("city",e.target.value)} placeholder="Cidade — UF"/></label><label>Nome do condomínio<input value={data.condo} onChange={e=>update("condo",e.target.value)} placeholder="Nome do condomínio"/></label></fieldset>}
    {step===3&&<fieldset><legend>Como a equipe pode falar com você?</legend><div className="form-grid"><label>Nome<input required value={data.name} onChange={e=>update("name",e.target.value)}/></label><label>Telefone<PhoneInput value={phone} onChange={setPhone}/></label><label>E-mail<input required type="email" value={data.email} onChange={e=>update("email",e.target.value)}/></label><label>Administradora<input value={data.admin} onChange={e=>update("admin",e.target.value)}/></label><label>Melhor horário<input value={data.time} onChange={e=>update("time",e.target.value)} placeholder="Ex.: à tarde"/></label><label className="honeypot">Empresa<input tabIndex={-1} autoComplete="off" value={data.company} onChange={e=>update("company",e.target.value)}/></label></div><label className="consent"><input type="checkbox" checked={data.consent} onChange={e=>update("consent",e.target.checked)}/> Concordo com o uso dos dados para retorno sobre esta solicitação, conforme a <Link href="/privacidade">Política de Privacidade</Link>.</label></fieldset>}
    <p className="form-status" aria-live="polite">{status}</p><div className="form-actions">{step>0&&<button type="button" className="button button--outline" onClick={()=>setStep(step-1)}>Voltar</button>}{step<3?<button type="button" className="button button--dark" onClick={next}>Próxima pergunta <Arrow/></button>:<><button className="button button--dark" type="submit">Solicitar avaliação <Arrow/></button><a className="button button--outline" href={whatsappUrl} target="_blank" rel="noreferrer">Prefiro WhatsApp</a></>}</div></form></section>
}

function Videos() { const [video,setVideo]=useState<number|null>(null);return <section id="videos" className="section videos"><SectionTitle eyebrow="THEOBEM EM MOVIMENTO" title="Veja como a experiência ganha vida." text="Os players abaixo estão preparados para receber os vídeos oficiais."/><div className="video-grid">{videos.map(([cat,title,duration],i)=><button key={title} onClick={()=>setVideo(i)}><Image unoptimized src={i===0?"/stores/theobem-store-entry.jpg":i===1?"/stores/theobem-store-hero.jpg":"/mascot/benzinho-main.png"} fill alt="Capa provisória de vídeo"/><span className="video-play">▶</span><small>{cat} · {duration}</small><b>{title}</b></button>)}</div>{video!==null&&<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setVideo(null)}}><div className="video-modal" role="dialog" aria-modal="true" aria-label="Vídeo em preparação"><button onClick={()=>setVideo(null)} aria-label="Fechar">×</button><span>▶</span><h3>{videos[video][1]}</h3><p>Adicionar arquivo de vídeo oficial ou URL configurada aqui. Nenhum conteúdo externo é reproduzido automaticamente.</p></div></div>}</section> }

function ProofAndFAQ() { const [current,setCurrent]=useState(0);return <><section className="section proof"><SectionTitle light eyebrow="RESULTADOS OFICIAIS" title="Crescimento se comprova com dados." text="Indicadores serão exibidos somente após a validação dos números oficiais da TheoBem."/><div className="metrics">{metrics.map(([n,l])=><div key={l}><strong>{n}</strong><span>{l}</span><small>DADO OFICIAL PENDENTE</small></div>)}</div></section><section className="section testimonials"><SectionTitle eyebrow="HISTÓRIAS REAIS" title="Quem vive a experiência, conta." text="Espaço reservado para depoimentos autorizados de síndicos, moradores e administradoras."/><div className="testimonial-card"><span>“</span><p>Depoimento oficial será inserido aqui após autorização e validação da TheoBem.</p><div><b>{["Síndico(a)","Morador(a)","Administradora"][current]}</b><small>Nome, condomínio e cidade pendentes</small></div></div><div className="dots">{[0,1,2].map(i=><button aria-label={`Ver depoimento ${i+1}`} className={i===current?"active":""} onClick={()=>setCurrent(i)} key={i}/>)}</div></section><FAQ/></> }

export function FAQ({limit}:{limit?:number}) { const [open,setOpen]=useState<number|null>(0);return <section id="faq" className="section faq"><SectionTitle eyebrow="PERGUNTAS FREQUENTES" title="O que você precisa saber."/><div>{faqs.slice(0,limit).map(([q,a],i)=><article key={q}><button aria-expanded={open===i} onClick={()=>setOpen(open===i?null:i)}><span>{q}</span><b>{open===i?"−":"+"}</b></button>{open===i&&<p>{a}</p>}</article>)}</div></section> }

function FinalCTA() { return <section className="final-cta"><Image unoptimized src="/stores/theobem-store-detail.jpg" alt="Detalhe de uma TheoBem" fill/><div/><section><span className="eyebrow light">O PRÓXIMO PASSO</span><h2>Mais conveniência pode começar aqui.</h2><p>Conte sobre o seu condomínio e receba uma avaliação inicial da TheoBem.</p><div className="actions"><Link className="button button--lime" href="/solicitar-proposta">Avaliar meu condomínio <Arrow/></Link><a className="button button--glass" href={whatsappUrl} target="_blank" rel="noreferrer">Conversar no WhatsApp</a></div></section></section> }

function BenzinhoWidget() {
  const [visible,setVisible]=useState(false),[open,setOpen]=useState(false),[message,setMessage]=useState("Olá! Eu sou o Bemzinho 👋 Posso te mostrar como funciona a TheoBem?");
  useEffect(()=>{const timer=setTimeout(()=>setVisible(true),12000);return()=>clearTimeout(timer)},[]);
  if(!visible)return null; const go=(type:"conhecer"|"sindico"|"morador")=>{setMessage(benzinhoFlows[type]);setTimeout(()=>document.getElementById(type==="sindico"?"simulador":type==="morador"?"cotidiano":"como-funciona")?.scrollIntoView({behavior:"smooth"}),350)};
  return <aside className={`widget ${open?"open":""}`} aria-label="Assistente Bemzinho"><button className="widget-avatar" aria-label={open?"Minimizar Bemzinho":"Abrir Bemzinho"} onClick={()=>setOpen(!open)}><Image unoptimized src="/mascot/benzinho-main.png" alt="" fill sizes="90px"/><span>Posso ajudar?</span></button>{open&&<div className="widget-panel"><button className="widget-close" onClick={()=>setOpen(false)} aria-label="Fechar assistente">×</button><b>Bemzinho</b><p aria-live="polite">{message}</p><div><button onClick={()=>go("conhecer")}>Quero conhecer</button><button onClick={()=>go("sindico")}>Sou síndico</button><button onClick={()=>go("morador")}>Sou morador</button><a href={whatsappUrl} target="_blank" rel="noreferrer">Falar no WhatsApp</a></div></div>}</aside>
}

function SyndicConversion(){return <><section className="syndic-bar"><div><strong>2 min</strong><span>para solicitar avaliação</span></div><div><strong>24h</strong><span>de conveniência ao morador</span></div><div><strong>TheoBem</strong><span>acompanha a operação</span></div></section><section className="section syndic-value"><SectionTitle eyebrow="UM DIFERENCIAL PERCEBIDO" title="Mais valor na rotina. Menos trabalho para a gestão."/><div className="syndic-grid"><article><span>01</span><h3>Implantação planejada</h3><p>Avaliamos o espaço e alinhamos cada etapa com a gestão.</p></article><article><span>02</span><h3>Operação acompanhada</h3><p>Abastecimento e rotina operacional sob acompanhamento TheoBem.</p></article><article><span>03</span><h3>Conveniência visível</h3><p>Um benefício que o morador entende no primeiro uso.</p></article></div><div className="syndic-callout"><div><span className="eyebrow light">SEM PROMESSAS GENÉRICAS</span><h2>Cada condomínio é avaliado individualmente.</h2></div><a href="#simulador" className="button button--lime">Começar avaliação <Arrow/></a></div></section><Simulator compact/><FAQ limit={5}/><FinalCTA/></>}

export function HomePage() { return <><Header/><main id="conteudo"><Hero/><DailyMoments/><HowItWorks/><StoreExplorer/><ImmersiveAndCompare/><Benefits/><AudienceSplit/><Simulator/><Videos/><ProofAndFAQ/><FinalCTA/></main><Footer/><BenzinhoWidget/></> }

export function InteriorPage({slug}:{slug:string}) {
  const content=pageContent[slug]; if(!content)return null; const isForm=["contato","solicitar-proposta"].includes(slug); const isFaq=slug==="faq"; const isSteps=slug==="como-funciona";
  return <><Header/><main id="conteudo"><section className="interior-hero"><Image unoptimized src={slug==="para-moradores"?"/stores/theobem-store-snacks.jpg":"/stores/theobem-store-entry.jpg"} fill priority alt="Unidade TheoBem"/><div/><section><span className="eyebrow light">{content.eyebrow}</span><h1>{content.title}</h1><p>{content.intro}</p>{!isForm&&!isFaq&&<Link className="button button--lime" href={slug==="para-sindicos"?"#simulador":"/solicitar-proposta"}>{slug==="para-sindicos"?"Avaliar meu condomínio":"Solicitar avaliação"} <Arrow/></Link>}</section></section>{slug==="para-sindicos"?<SyndicConversion/>:isForm?<Simulator compact/>:isFaq?<FAQ/>:<><section className="section interior-body"><SectionTitle eyebrow={isSteps?"SETE ETAPAS":"PENSADO PARA A ROTINA"} title={isSteps?"Do primeiro contato à operação acompanhada.":"Uma experiência que une tecnologia e cuidado."}/><div className="timeline">{(isSteps?["Avaliação do condomínio","Análise do espaço","Planejamento","Implantação","Abastecimento","Inauguração","Monitoramento e reposição"]:benefits.map(x=>x[1])).map((x,i)=><article key={x}><span>{String(i+1).padStart(2,"0")}</span><h3>{x}</h3><p>{isSteps?"Cada etapa é alinhada conforme o perfil e as condições do condomínio.":benefits[i]?.[2]}</p></article>)}</div></section><FinalCTA/></>}</main><Footer/><BenzinhoWidget/></>;
}
