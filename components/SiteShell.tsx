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
      <Link href="/" className="brand" aria-label="TheoBem — início"><Image src="/brand/theobem-logo.png" alt="TheoBem" width={140} height={90} priority unoptimized /></Link>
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
    <div><Image src="/brand/theobem-logo.png" alt="TheoBem" width={170} height={110} unoptimized/><p>Praticidade para moradores.<br/>Tranquilidade para a gestão.</p></div>
    <div><h3>Explore</h3>{navigation.slice(1).map(([l,h]) => <Link href={h} key={h}>{l}</Link>)}</div>
    <div><h3>Converse</h3><Link href="/solicitar-proposta">Solicitar avaliação</Link><a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a><Link href="/privacidade">Privacidade</Link><Link href="/termos">Termos</Link></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} TheoBem</span><span>Pensando no seu bem-estar.</span></div></footer>;
}

function SectionTitle({eyebrow, title, text, light=false}:{eyebrow:string;title:string;text?:string;light?:boolean}) {
  return <div className={`section-heading ${light ? "light" : ""}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function OfficialVideoModal({onClose}:{onClose:()=>void}) {
  const dialog=useRef<HTMLDivElement>(null);
  useEffect(()=>{const fn=(e:KeyboardEvent)=>{if(e.key==="Escape")onClose()};addEventListener("keydown",fn);dialog.current?.focus();return()=>removeEventListener("keydown",fn)},[onClose]);
  return <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}><div className="official-video-modal" role="dialog" aria-modal="true" aria-labelledby="official-video-title" tabIndex={-1} ref={dialog}><button className="official-video-close" onClick={onClose} aria-label="Fechar vídeo">×</button><h2 id="official-video-title" className="sr-only">Vídeo oficial da TheoBem</h2><video controls autoPlay playsInline preload="metadata"><source src="/videos/theobem-oficial.mp4" type="video/mp4"/>Seu navegador não oferece suporte à reprodução deste vídeo.</video></div></div>;
}

function Hero() {
  const [showVideo,setShowVideo]=useState(false);
  return <><section className="hero" aria-labelledby="hero-title">
    <Image src="/stores/theobem-store-hero.jpg" alt="Prateleiras abastecidas de uma unidade TheoBem" fill priority sizes="100vw" className="hero-image" />
    <div className="hero-shade"/><div className="hero-grain"/>
    <div className="hero-content"><div className="hero-copy"><span className="eyebrow light">MINIMERCADO AUTÔNOMO NO SEU CONDOMÍNIO</span><h1 id="hero-title">O mercado do seu condomínio.<br/><em>Aberto 24 horas.</em></h1><p>Tecnologia, praticidade e autonomia para transformar a experiência dos moradores.</p><div className="actions"><Link className="button button--lime" href="/solicitar-proposta">Solicitar uma proposta <Arrow /></Link><a className="button button--glass" href="#como-funciona">Ver como funciona</a></div></div>
      <button className="video-teaser" onClick={()=>setShowVideo(true)} aria-label="Assistir ao vídeo oficial da TheoBem"><span className="play">▶</span><span><b>Conheça a experiência</b><small>Assista ao vídeo oficial da TheoBem</small></span></button>
    </div>
    <div className="benefit-strip">{["Aberto 24 horas","Compra autônoma","Operação acompanhada","Tecnologia","Mais praticidade"].map((x,i)=><span key={x}><i>{String(i+1).padStart(2,"0")}</i>{x}</span>)}</div>
    <a href="#cotidiano" className="scroll-cue" aria-label="Rolar para a próxima seção">Role para descobrir <b>↓</b></a>
  </section>{showVideo&&<OfficialVideoModal onClose={()=>setShowVideo(false)}/>}</>;
}

function DailyMoments() { return <section id="cotidiano" className="section moments"><SectionTitle eyebrow="A VIDA ACONTECE" title="O essencial, na hora em que você precisa." text="Comprar bem também é ganhar tempo."/><div className="moment-grid">{dailyMoments.map(([time,title,text],i)=><article className="moment-card" key={time}><Image src={i===0?"/stores/theobem-store-detail.jpg":i===1?"/stores/theobem-store-entry.jpg":"/stores/theobem-store-snacks.jpg"} alt="Detalhe de uma unidade TheoBem" fill sizes="(max-width: 760px) 100vw, 33vw"/><div/><span>{time}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section> }

function HowItWorks() { return <section id="como-funciona" className="section section--dark"><SectionTitle light eyebrow="COMO FUNCIONA" title="Simples, inteligente e eficiente." text="Da avaliação à rotina da unidade, a TheoBem acompanha cada etapa."/><div className="steps">{steps.map(([n,t,d])=><article key={n}><span>{n}</span><div className="step-icon">{n==="01"?"⌂":n==="02"?"▦":n==="03"?"◎":"◉"}</div><h3>{t}</h3><p>{d}</p></article>)}</div><Link className="text-link" href="/como-funciona">Conheça todas as etapas <Arrow /></Link></section> }

function StoreExplorer() {
  const [active,setActive]=useState<number|null>(null);
  useEffect(()=>{ const fn=(e:KeyboardEvent)=>{if(e.key==="Escape")setActive(null)};addEventListener("keydown",fn);return()=>removeEventListener("keydown",fn)},[]);
  return <section className="section explorer"><SectionTitle eyebrow="EXPLORE UMA THEOBEM POR DENTRO" title="Tudo tem seu lugar. E tudo fica perto." text="Selecione os pontos para conhecer detalhes da experiência."/><div className="explorer-frame"><Image src="/stores/theobem-store-hero.jpg" alt="Interior abastecido da TheoBem com pontos interativos" fill sizes="100vw"/>{hotspots.map((h,i)=><button key={h.title} className={`hotspot ${active===i?"active":""}`} style={{left:`${h.x}%`,top:`${h.y}%`}} onClick={()=>setActive(active===i?null:i)} aria-label={`${h.title}: ${h.description}`}><span>{i+1}</span>{active===i&&<b role="tooltip"><strong>{h.title}</strong><small>{h.description}</small></b>}</button>)}</div></section>
}

function ImmersiveAndCompare() {
  const [tour,setTour]=useState(false); const [split,setSplit]=useState(52); const dialog=useRef<HTMLDivElement>(null);
  useEffect(()=>{if(!tour)return;const fn=(e:KeyboardEvent)=>{if(e.key==="Escape")setTour(false)};addEventListener("keydown",fn);dialog.current?.focus();return()=>removeEventListener("keydown",fn)},[tour]);
  return <><section className="section tour"><div className="tour-copy"><SectionTitle light eyebrow="TOUR 360°" title="Entre e conheça cada detalhe" text="Explore uma unidade TheoBem e veja como tecnologia, organização e conveniência fazem parte da experiência."/><button className="button button--lime" onClick={()=>setTour(true)}>Fazer tour 360° <Arrow /></button></div><Image src="/stores/theobem-store-detail.jpg" fill alt="Detalhe da unidade TheoBem" sizes="100vw"/></section>
    <section className="section compare"><SectionTitle eyebrow="ANTES & DEPOIS" title={"Transformamos espaços.\nTransformamos experiências."}/><div className="compare-box"><Image src="/stores/theobem-space-after-v1.jpg" fill alt="Espaço depois da implantação da TheoBem" sizes="100vw"/><div className="compare-before" style={{clipPath:`inset(0 ${100-split}% 0 0)`}}><Image src="/stores/theobem-space-before-v5.jpeg" fill alt="Espaço disponível antes da implantação da TheoBem" sizes="100vw"/><span>ANTES · espaço disponível</span></div><span className="after-label">DEPOIS · THEOBEM</span><input aria-label="Comparar antes e depois" type="range" min="8" max="92" value={split} onChange={e=>setSplit(Number(e.target.value))}/><i style={{left:`${split}%`}}>↔</i></div></section>
    {tour&&<div className="modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setTour(false)}}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="tour-title" tabIndex={-1} ref={dialog}><button className="modal-close" onClick={()=>setTour(false)} aria-label="Fechar">×</button><Image src="/stores/theobem-store-hero.jpg" fill alt="Demonstração visual da unidade TheoBem"/><div><span className="eyebrow light">DEMONSTRAÇÃO</span><h2 id="tour-title">Tour 360° em preparação</h2><p>Este espaço está preparado para receber um panorama oficial, Kuula, Matterport ou iframe autorizado. A imagem atual é apenas uma demonstração identificada.</p></div></div></div>}</>;
}

function Benefits() { return <section className="section benefits-section"><SectionTitle eyebrow="CONVENIÊNCIA COM PROPÓSITO" title="Mais praticidade. Menos distância entre querer e resolver."/><div className="benefit-grid">{benefits.map(([icon,title,text])=><article key={title}><span>{icon}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section> }

function AudienceSplit() { return <section className="audience"><article><Image src="/stores/theobem-store-entry.jpg" fill alt="Morador utilizando uma unidade TheoBem"/><div/><span className="eyebrow light">PARA A GESTÃO</span><h2>Um diferencial que cabe na rotina do condomínio.</h2><p>Implantação planejada, operação acompanhada e mais conveniência para todos.</p><Link className="button button--glass" href="/para-sindicos">Visão para síndicos <Arrow /></Link></article><article><Image src="/stores/theobem-store-snacks.jpg" fill alt="Produtos disponíveis na TheoBem"/><div/><span className="eyebrow light">PARA QUEM MORA</span><h2>A compra que faltou está logo ali.</h2><p>Conforto, autonomia e disponibilidade para os imprevistos do dia.</p><Link className="button button--glass" href="/para-moradores">Experiência dos moradores <Arrow /></Link></article></section> }

function PhoneInput({value,onChange}:{value:string;onChange:(v:string)=>void}) { const mask=(v:string)=>{const n=v.replace(/\D/g,"").slice(0,11);return n.length>10?n.replace(/(\d{2})(\d{5})(\d{0,4})/,"($1) $2-$3"):n.replace(/(\d{2})(\d{4})(\d{0,4})/,"($1) $2-$3")};return <input required inputMode="tel" value={value} onChange={e=>onChange(mask(e.target.value))} placeholder="(00) 00000-0000"/> }

export function Simulator({compact=false}:{compact?:boolean}) {
  const [step,setStep]=useState(0); const [status,setStatus]=useState(""); const [phone,setPhone]=useState(""); const [sending,setSending]=useState(false); const [sent,setSent]=useState(false);
  const [data,setData]=useState({units:"",space:"",city:"",name:"",email:"",condo:"",residents:"",admin:"",time:"",consent:false,company:""});
  const update=(k:string,v:string|boolean)=>setData({...data,[k]:v});
  const next=()=>{if(step===0&&!data.units||step===1&&!data.space||step===2&&!data.city){setStatus("Preencha esta informação para continuar.");return}setStatus("");setStep(Math.min(step+1,3))};
  const submit=async(e:React.FormEvent)=>{e.preventDefault();if(sending||sent)return;if(!data.name||!phone||!data.email){setStatus("Preencha nome, telefone e e-mail para enviar.");return}if(!data.consent){setStatus("Confirme o consentimento para enviar.");return}setSending(true);setStatus("Enviando…");try{const response=await fetch("/api/proposta",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...data,phone})});const result=await response.json() as {ok?:boolean;message?:string};setStatus(result.message||"Não foi possível enviar agora. Tente novamente.");if(response.ok&&result.ok)setSent(true)}catch{setStatus("Não foi possível enviar agora. Verifique sua conexão e tente novamente.")}finally{setSending(false)}};
  const hostMessages=["Vamos começar pelo tamanho do condomínio.","Ótimo. Agora quero entender o espaço disponível.","Estamos quase lá. Só preciso saber a localização.","Último passo: como a equipe pode falar com você?"];
  return <section id="simulador" className={compact?"simulator compact":"section simulator"}><div className="simulator-host"><div className="simulator-mascot"><Image src="/mascot/benzinho-main.png" alt="Bemzinho, anfitrião digital da TheoBem" width={300} height={520} unoptimized/><p className="simulator-speech" aria-live="polite">{hostMessages[step]}</p></div><span className="eyebrow light">SIMULADOR PARA SÍNDICOS</span><h2>Seu condomínio combina com uma TheoBem?</h2><p>Responda algumas perguntas para uma avaliação inicial — sem compromisso e sem aprovação automática.</p></div><form onSubmit={submit} className="simulator-form" noValidate><div className="progress"><span style={{width:`${(step+1)*25}%`}}/></div><small>ETAPA {step+1} DE 4</small>
    {step===0&&<fieldset><legend>Primeiro, quantas unidades existem no condomínio?</legend><label>Quantidade de unidades<input type="number" min="1" value={data.units} onChange={e=>update("units",e.target.value)} placeholder="Ex.: 120"/></label><label>Moradores estimados<input type="number" min="1" value={data.residents} onChange={e=>update("residents",e.target.value)} placeholder="Ex.: 360"/></label></fieldset>}
    {step===1&&<fieldset><legend>Ótimo. Existe algum espaço disponível para implantação?</legend><div className="choice-row">{["Sim","Ainda não sei","Não definido"].map(x=><button type="button" className={data.space===x?"selected":""} onClick={()=>update("space",x)} key={x}>{x}</button>)}</div></fieldset>}
    {step===2&&<fieldset><legend>Em qual cidade o condomínio está localizado?</legend><label>Cidade<input value={data.city} onChange={e=>update("city",e.target.value)} placeholder="Cidade — UF"/></label><label>Nome do condomínio<input value={data.condo} onChange={e=>update("condo",e.target.value)} placeholder="Nome do condomínio"/></label></fieldset>}
    {step===3&&<fieldset><legend>Como a equipe pode falar com você?</legend><div className="form-grid"><label>Nome<input required value={data.name} onChange={e=>update("name",e.target.value)}/></label><label>Telefone<PhoneInput value={phone} onChange={setPhone}/></label><label>E-mail<input required type="email" value={data.email} onChange={e=>update("email",e.target.value)}/></label><label>Administradora<input value={data.admin} onChange={e=>update("admin",e.target.value)}/></label><label>Melhor horário<input value={data.time} onChange={e=>update("time",e.target.value)} placeholder="Ex.: à tarde"/></label><label className="honeypot">Empresa<input tabIndex={-1} autoComplete="off" value={data.company} onChange={e=>update("company",e.target.value)}/></label></div><label className="consent"><input type="checkbox" checked={data.consent} onChange={e=>update("consent",e.target.checked)}/> Concordo com o uso dos dados para retorno sobre esta solicitação, conforme a <Link href="/privacidade">Política de Privacidade</Link>.</label></fieldset>}
    <p className={`form-status ${sent?"form-status--success":""}`} aria-live="polite">{status}</p><div className="form-actions">{step>0&&!sent&&<button type="button" className="button button--outline" onClick={()=>setStep(step-1)}>Voltar</button>}{step<3?<button type="button" className="button button--dark" onClick={next}>Continuar <Arrow/></button>:<><button className="button button--dark" type="submit" disabled={sending||sent}>{sending?"Enviando…":sent?"Solicitação enviada":"Enviar para análise"} {!sent&&<Arrow/>}</button><a className="button button--outline" href={whatsappUrl} target="_blank" rel="noreferrer">Continuar pelo WhatsApp</a></>}</div></form></section>
}

function Videos() { const [video,setVideo]=useState<number|null>(null);return <section id="videos" className="section videos"><SectionTitle eyebrow="THEOBEM EM MOVIMENTO" title="Veja como a experiência ganha vida." text="Assista ao vídeo oficial e conheça mais sobre a TheoBem."/><div className="video-grid">{videos.map(([cat,title,duration],i)=><button key={title} onClick={()=>setVideo(i)}><Image src={i===0?"/stores/theobem-store-entry.jpg":i===1?"/stores/theobem-store-hero.jpg":"/mascot/benzinho-main.png"} fill alt={i===0?"Capa do vídeo oficial da TheoBem":"Capa provisória de vídeo"} unoptimized={i===2}/><span className="video-play">▶</span><small>{i===0?"VÍDEO OFICIAL":`${cat} · ${duration}`}</small><b>{title}</b></button>)}</div>{video===0&&<OfficialVideoModal onClose={()=>setVideo(null)}/>} {video!==null&&video>0&&<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setVideo(null)}}><div className="video-modal" role="dialog" aria-modal="true" aria-label="Vídeo em preparação"><button onClick={()=>setVideo(null)} aria-label="Fechar">×</button><span>▶</span><h3>{videos[video][1]}</h3><p>Este conteúdo estará disponível em breve.</p></div></div>}</section> }

function ProofAndFAQ() { const [current,setCurrent]=useState(0);return <><section className="section proof"><SectionTitle light eyebrow="RESULTADOS OFICIAIS" title="Crescimento se comprova com dados." text="Indicadores serão exibidos somente após a validação dos números oficiais da TheoBem."/><div className="metrics">{metrics.map(([n,l])=><div key={l}><strong>{n}</strong><span>{l}</span><small>DADO OFICIAL PENDENTE</small></div>)}</div></section><section className="section testimonials"><SectionTitle eyebrow="HISTÓRIAS REAIS" title="Quem vive a experiência, conta." text="Espaço reservado para depoimentos autorizados de síndicos, moradores e administradoras."/><div className="testimonial-card"><span>“</span><p>Depoimento oficial será inserido aqui após autorização e validação da TheoBem.</p><div><b>{["Síndico(a)","Morador(a)","Administradora"][current]}</b><small>Nome, condomínio e cidade pendentes</small></div></div><div className="dots">{[0,1,2].map(i=><button aria-label={`Ver depoimento ${i+1}`} className={i===current?"active":""} onClick={()=>setCurrent(i)} key={i}/>)}</div></section><FAQ/></> }

export function FAQ({limit}:{limit?:number}) { const [open,setOpen]=useState<number|null>(0);return <section id="faq" className="section faq"><SectionTitle eyebrow="PERGUNTAS FREQUENTES" title="O que você precisa saber."/><div>{faqs.slice(0,limit).map(([q,a],i)=><article key={q}><button aria-expanded={open===i} onClick={()=>setOpen(open===i?null:i)}><span>{q}</span><b>{open===i?"−":"+"}</b></button>{open===i&&<p>{a}</p>}</article>)}</div></section> }

function FinalCTA() { return <section className="final-cta"><Image src="/stores/theobem-store-detail.jpg" alt="Detalhe de uma TheoBem" fill/><div/><Image className="cta-mascot" src="/mascot/benzinho-main.png" alt="Bemzinho" width={260} height={450} unoptimized/><section><span className="eyebrow light">O PRÓXIMO PASSO</span><h2>Seu condomínio está pronto para uma experiência mais moderna?</h2><p>Converse com a TheoBem e descubra como levar tecnologia, praticidade e conveniência para seus moradores.</p><div className="actions"><Link className="button button--lime" href="/solicitar-proposta">Solicitar uma avaliação <Arrow/></Link><a className="button button--glass" href={whatsappUrl} target="_blank" rel="noreferrer">Falar com a TheoBem</a></div></section></section> }

function BenzinhoWidget() {
  const [visible,setVisible]=useState(false),[open,setOpen]=useState(false),[message,setMessage]=useState("Olá! Eu sou o Bemzinho 👋 Posso te mostrar como funciona a TheoBem?");
  useEffect(()=>{const delay=innerWidth<700?18000:10000;const timer=setTimeout(()=>setVisible(true),delay);return()=>clearTimeout(timer)},[]);
  if(!visible)return null; const go=(type:"conhecer"|"sindico"|"morador")=>{setMessage(benzinhoFlows[type]);setTimeout(()=>document.getElementById(type==="sindico"?"simulador":type==="morador"?"cotidiano":"como-funciona")?.scrollIntoView({behavior:"smooth"}),350)};
  return <aside className={`widget ${open?"open":""}`} aria-label="Assistente Bemzinho"><button className="widget-avatar" aria-label={open?"Minimizar Bemzinho":"Posso ajudar? Abrir Bemzinho"} aria-expanded={open} onClick={()=>setOpen(!open)}><Image src="/mascot/benzinho-main.png" alt="" fill sizes="72px" unoptimized/><span className="widget-label" aria-hidden="true">Posso Ajudar</span><span className="widget-status" aria-hidden="true"/></button>{open&&<div className="widget-panel"><button className="widget-close" onClick={()=>setOpen(false)} aria-label="Fechar assistente">×</button><b>Bemzinho</b><p aria-live="polite">{message}</p><div><button onClick={()=>go("conhecer")}>Quero conhecer</button><button onClick={()=>go("sindico")}>Sou síndico</button><button onClick={()=>go("morador")}>Sou morador</button><a href={whatsappUrl} target="_blank" rel="noreferrer">Falar no WhatsApp</a></div></div>}</aside>
}

export function HomePage() { return <><Header/><main id="conteudo"><Hero/><DailyMoments/><HowItWorks/><StoreExplorer/><ImmersiveAndCompare/><Benefits/><AudienceSplit/><Simulator/><Videos/><ProofAndFAQ/><FinalCTA/></main><Footer/><BenzinhoWidget/></> }

export function InteriorPage({slug}:{slug:string}) {
  const content=pageContent[slug]; if(!content)return null; const isForm=["contato","solicitar-proposta"].includes(slug); const isFaq=slug==="faq"; const isSteps=slug==="como-funciona";
  return <><Header/><main id="conteudo"><section className="interior-hero"><Image src={slug==="para-moradores"?"/stores/theobem-store-snacks.jpg":"/stores/theobem-store-entry.jpg"} fill priority alt="Unidade TheoBem"/><div/><section><span className="eyebrow light">{content.eyebrow}</span><h1>{content.title}</h1><p>{content.intro}</p>{!isForm&&!isFaq&&<Link className="button button--lime" href="/solicitar-proposta">Solicitar avaliação <Arrow/></Link>}</section></section>{isForm?<Simulator compact/>:isFaq?<FAQ/>:<><section className="section interior-body"><SectionTitle eyebrow={isSteps?"SETE ETAPAS":"PENSADO PARA A ROTINA"} title={isSteps?"Do primeiro contato à operação acompanhada.":"Uma experiência que une tecnologia e cuidado."}/><div className="timeline">{(isSteps?["Avaliação do condomínio","Análise do espaço","Planejamento","Implantação","Abastecimento","Inauguração","Monitoramento e reposição"]:benefits.map(x=>x[1])).map((x,i)=><article key={x}><span>{String(i+1).padStart(2,"0")}</span><h3>{x}</h3><p>{isSteps?"Cada etapa é alinhada conforme o perfil e as condições do condomínio.":benefits[i]?.[2]}</p></article>)}</div></section><FinalCTA/></>}</main><Footer/><BenzinhoWidget/></>;
}
