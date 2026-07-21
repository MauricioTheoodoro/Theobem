import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://theobem.example"),
  title: { default: "TheoBem | Minimercado autônomo em condomínios", template: "%s | TheoBem" },
  description: "Minimercados autônomos 24 horas dentro de condomínios. Tecnologia, praticidade e autonomia para moradores e gestores.",
  keywords: ["minimercado em condomínio","minimercado autônomo","mercado 24 horas em condomínio","solução para síndicos","tecnologia para condomínios"],
  alternates: { canonical: "/" },
  openGraph: { title:"TheoBem — O mercado do seu condomínio",description:"Tecnologia, praticidade e autonomia. Aberto 24 horas.",type:"website",locale:"pt_BR",images:[{url:"/og.png",width:1200,height:630,alt:"TheoBem — O mercado do seu condomínio. Aberto 24 horas."}] },
  twitter: { card:"summary_large_image",title:"TheoBem",description:"O mercado do seu condomínio. Aberto 24 horas.",images:["/og.png"] },
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Organization",name:"TheoBem",url:"https://theobem.example"})}}/></body></html>}
