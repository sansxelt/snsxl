import type { Metadata } from "next";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Nishanth Dasari | Reviewer portfolio", robots: { index: false, follow: false, nocache: true } };

type Box = [number,number,number,number];
async function evidence(name: string, boxes: Box[] = []) {
  try {
    const source = await readFile(join(process.cwd(), "assets", "evidence", name));
    const input = sharp(source);
    if (boxes.length) {
      const {width,height} = await input.metadata();
      if (!width || !height || boxes.some(([x,y,w,h]) => x<0 || y<0 || x+w>width || y+h>height)) return null;
      const overlays = boxes.map(([left,top,width,height]) => ({
        left, top, input: { create: { width,height,channels:3 as const,background:"#111111" } }
      }));
      const output = await input.composite(overlays).png().toBuffer();
      return "data:image/png;base64,"+output.toString("base64");
    }
    return "data:image/png;base64,"+(await input.png().toBuffer()).toString("base64");
  } catch { return null; } // Never fall back to unredacted originals.
}
function Proof({src,label}:{src:string|null,label:string}) {
  return <figure style={{margin:"20px 0"}}>{src ? <a href={src} download="review-evidence.png"><img src={src} alt={label} style={{maxWidth:"100%",maxHeight:560,objectFit:"contain",borderRadius:8,display:"block"}}/></a> : <p>Evidence currently unavailable.</p>}<figcaption style={{fontSize:14,color:"#b5bdc9",marginTop:8}}>{label}</figcaption></figure>;
}
const sectionStyle = {padding:"36px 0",borderTop:"1px solid #30343c",scrollMarginTop:24};
export default async function Review() {
  const [quataun,secretverse,evade,tiny,templates,stanford] = await Promise.all([
    evidence("quataun-role.jpg",[[63,200,37,13],[63,213,43,12]]),
    evidence("secretverse-role.jpg",[[63,194,40,14],[63,208,43,12]]),
    evidence("evade-role.jpg",[[50,58,64,19]]),
    evidence("tiny-lab-role.jpg",[[360,783,196,54],[360,843,225,48]]),
    evidence("roblox-templates.png"),
    evidence("stanford.webp"),
  ]);
  return <main style={{position:"relative",maxWidth:920,margin:"0 auto",padding:"48px 24px 80px",color:"#e6e9ef",lineHeight:1.65,background:"#0b0d12"}}>
    <p style={{color:"#a5aebd",letterSpacing:".12em",fontSize:12}}>REVIEWER PORTFOLIO</p>
    <h1 style={{fontSize:"clamp(36px,7vw,64px)",lineHeight:1.1,margin:"16px 0"}}>Nishanth Dasari</h1>
    <p>Founder of Vraelis. Previously built games, security and child-safety systems.</p>
    <nav aria-label="Portfolio sections" style={{display:"flex",gap:18,flexWrap:"wrap",margin:"24px 0"}}><a href="#now">Ventures</a><a href="#proof">Roblox</a><a href="#easi">EASI</a><a href="#synapse">Synapse X</a><a href="#path">Education</a></nav>
    <section id="now" style={sectionStyle}><h2>Ventures</h2><p>Solo founder of Vraelis, building identity, provenance and security for physical AI systems. Targeting a $3M pre-seed by the end of Q2 2027, following discussions with Nassau Street Partners. Founding board member at NIO Trade.</p><p><a href="https://vraelis.com/news/financing-update">Financing update</a> · <a href="https://foremake.com">Foremake</a> · <a href="https://nio.trade">NIO Trade</a></p></section>
    <section id="proof" style={sectionStyle}><h2>Roblox development</h2><p>4+ years of development; 12.5B+ combined visits across associated experiences; 75+ games and templates created and sold; 417 owned project files and approximately 50 additional projects (founder-reported figures).</p><p>Former operations manager at Quataun. Worked with developers affiliated with Do Big Studios, not directly contracted. The screenshots below retain visible role and verification indicators while redacting the account names.</p>
    <Proof src={quataun} label="Quataun — operations manager role (account name redacted)"/>
    <Proof src={secretverse} label="SecretVerse Studio — QA manager role (account name redacted)"/>
    <Proof src={evade} label="Evade contributor announcement, December 2023 (account name redacted)"/>
    <Proof src={tiny} label="Tiny Lab Studios owners list (account name redacted)"/>
    <Proof src={templates} label="Examples of game templates shared on LinkedIn"/>
    </section>
    <section id="easi" style={sectionStyle}><h2>EASI Child Safety</h2><p>Contributed to the shared moderation and cross-experience child-safety system. 14,000+ participating experiences and 500,000+ reported bans.</p><p><a href="https://x.com/modfordummies/status/1968072010778759389">Project reference</a></p></section>
    <section id="synapse" style={sectionStyle}><h2>Synapse X</h2><p>Former contributor to software development, reverse engineering and compatibility. Founder-reported 8.5M+ downloads across paid and pirated copies; retained 15% equity after stepping away.</p><p><a href="https://x.synapse.to">Project shutdown announcement</a></p></section>
    <section id="path" style={sectionStyle}><h2>Education and research</h2><p>Stanford Pre-Collegiate Product Design, on full tuition aid; research internship at Analog Devices; NASA Space Apps award (reported).</p><Proof src={stanford} label="Stanford Product Design completion certificate, July 18, 2025"/><p><a href="https://www.linkedin.com/in/beamed/details/honors/">LinkedIn honors</a> · <a href="https://www.linkedin.com/in/beamed/details/experience/">LinkedIn experience</a></p></section>
    <p style={{color:"#a5aebd",fontSize:13}}>Selected reviewer evidence. Original private portfolio and visit administration remain protected.</p>
  </main>;
}
