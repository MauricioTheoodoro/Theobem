import type { MetadataRoute } from "next";
import { pageContent } from "@/data/site-content";
export default function sitemap():MetadataRoute.Sitemap{const base="https://theobem.example";return [{url:base,lastModified:new Date(),priority:1},...Object.keys(pageContent).map(slug=>({url:`${base}/${slug}`,lastModified:new Date(),priority:.7}))]}
