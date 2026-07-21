import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InteriorPage } from "@/components/SiteShell";
import { pageContent } from "@/data/site-content";
export function generateStaticParams(){return Object.keys(pageContent).map(slug=>({slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const p=pageContent[slug];return p?{title:p.title,description:p.intro,alternates:{canonical:`/${slug}`}}:{}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!pageContent[slug])notFound();return <InteriorPage slug={slug}/>}
