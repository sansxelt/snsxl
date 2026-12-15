import "server-only";
import type { ReactNode } from "react";
import Credits from "./Credits";
import Presentation from "./Presentation";
import Scene from "./Scene";

type Audience = { share: string } | { age: number };

function Arrow({ direction = "external" }: { direction?: "external" | "down" | "right" }) {
  return <svg className={"folio-arrow " + direction} aria-hidden="true" width="16" height="16" viewBox="0 0 20 20"
    fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3.5 10h13M10 3.5l6.5 6.5-6.5 6.5" />
  </svg>;
}

function External({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}<Arrow /></a>;
}

function Navigation() {
  return <>
    <a className="skip" href="#now">Skip to content</a>
    <header className="topbar">
      <a className="topbar-name" href="#top">Nishanth Dasari</a>
      <nav className="topbar-nav" aria-label="Chapters">
        <span className="topbar-pill" aria-hidden="true" />
        <a href="#now"><span className="n">01</span>Now</a>
        <a href="#proof"><span className="n">02</span>Proof</a>
        <a href="#path"><span className="n">03</span>Path</a>
        <a href="#me"><span className="n">04</span>Me</a>
      </nav>
      <a className="topbar-cta" href="#contact">Contact</a>
      <a className="topbar-mail" href="#contact" aria-label="Contact">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
          <path d="M4 6.5h16v11H4z" /><path d="M4.5 7l7.5 6 7.5-6" />
        </svg>
      </a>
      <span className="topbar-progress" aria-hidden="true"><i /></span>
    </header>
  </>;
}

function CurrentWork() {
  return <section className="chapter" id="now" data-chapter="Vraelis" aria-labelledby="now-title">
    <div className="slide">
      <div className="folio-wrap">
        <p className="kicker r">Solo founder &amp; CEO · July 2026 to present</p>
        <h2 className="display r" id="now-title">Vraelis.</h2>
        <p className="folio-lead r">Two desktop apps help engineers trace a robot’s decisions back to its software and sensors.</p>
        <div className="folio-pair r">
          <article>
            <h3><External href="https://vraelis.com/onyx">Onyx</External></h3>
            <p>After I changed the model file, the same input returned 3 before a session reload and 4 after.</p>
            <External href="https://research.vraelis.com/projects/onyx-session-reload">See the reload experiment</External>
          </article>
          <article>
            <h3><External href="https://vraelis.com/imprint">Imprint</External></h3>
            <p>A simulated cart stopped 13.57 cm short. When it waited 50 ms longer for a sensor reading, it hit the barrier.</p>
            <External href="https://vraelis.com/news/imprint-braking-study">Read the 42-run study</External>
          </article>
        </div>
      </div>
    </div>
  </section>;
}

function GameWork({ basePath }: { basePath: string }) {
  return <section className="chapter" id="proof" data-chapter="Roblox" aria-labelledby="proof-title">
    <div className="slide center">
      <p className="kicker r">Roblox · 2022–2026</p>
      <h2 className="big-num visits compressed" id="proof-title" data-to="12500000000" aria-label="12.5 billion plus">12.5B+</h2>
      <p className="big-caption r">Lifetime visits to games I built or contributed to.</p>
      <p className="body r">I sold 75+ games and templates and worked with communities totaling 25M+ memberships.</p>
      <div className="folio-inline r">
        <a href="#projects">See my credits<Arrow direction="down" /></a>
        <External href="https://www.roblox.com/communities/35744692/Sansxel-Games">Sansxel Games</External>
      </div>
    </div>
    <div className="slide" id="projects">
      <div className="folio-wrap">
        <h3 className="folio-title r">Game credits.</h3>
        <div className="r"><Credits basePath={basePath} /></div>
      </div>
    </div>
    <div className="slide" id="synapse">
      <div className="folio-wrap">
        <h3 className="folio-title r">Security &amp; player safety.</h3>
        <div className="folio-pair folio-metrics r">
          <article>
            <p className="kicker">Synapse X · 2023–2024</p>
            <strong className="glow">8.5M+</strong>
            <p>Downloads reported by the project. I contributed to development and reverse engineering.</p>
            <External href="https://x.com/4Lulzy/status/2105738514021437881">Project reference</External>
          </article>
          <article id="easi">
            <p className="kicker">EASI · 2025</p>
            <strong className="glow">14K+</strong>
            <p>Roblox experiences in the EASI network. I helped developers share moderation records to protect young players.</p>
            <External href="https://x.com/ModForDummies/status/1968072010778759389">How EASI works</External>
          </article>
        </div>
      </div>
    </div>
  </section>;
}

function Background({ basePath }: { basePath: string }) {
  return <section className="chapter" id="path" data-chapter="Education & experience" aria-labelledby="path-title">
    <div className="slide">
      <div className="folio-wrap folio-split">
        <div>
          <p className="kicker r">Stanford Pre-Collegiate Summer Institutes</p>
          <h2 className="folio-title r" id="path-title">Product design<br /><span className="glow">at 14.</span></h2>
          <p className="body r">I received full tuition aid and completed the course in July 2025.</p>
          <div className="folio-inline r"><External href="https://summerinstitutes.spcs.stanford.edu/">Explore the program</External></div>
        </div>
        <a className="folio-certificate r" href={basePath + "/stanford.webp"} target="_blank" rel="noopener noreferrer">
          <img src={basePath + "/stanford.webp"} width="1209" height="925" loading="lazy" alt="Stanford Pre-Collegiate certificate of completion for Product Design" />
          <span>Open certificate <Arrow /></span>
        </a>
      </div>
    </div>
    <div className="slide" id="youth-engagement">
      <div className="folio-wrap">
        <p className="kicker r">Student advisor · October 2022 to May 2025</p>
        <h3 className="folio-title r"><span className="glow">275 hours</span> of service.</h3>
        <p className="folio-lead r">Through a school program, I advised the U.S. Department of Education on mental health, school safety and substance use prevention.</p>
        <dl className="folio-rows r">
          <div><dt>AlphaSights</dt><dd>Paid consultant on Roblox game development and monetization.</dd><dd>Sep–Nov 2025</dd></div>
          <div><dt>Analog Devices</dt><dd>Research intern studying circuit testing and component analysis.</dd><dd>Jul–Aug 2025</dd></div>
          <div><dt><External href="https://ninjaboiii007.wixsite.com/mysite">Sansxel Tech</External></dt><dd>My first hardware and product design business.</dd><dd>Jul 2024–Jan 2025</dd></div>
        </dl>
      </div>
    </div>
  </section>;
}

function About({ audience }: { audience: Audience }) {
  return <div className="slide" id="ventures">
    <div className="folio-wrap">
      <p className="kicker r">Northern California</p>
      <h2 id="me-title" className="folio-title r">Nishanth Dasari.</h2>
      <p className="folio-lead r">{"age" in audience && <>I’m {audience.age}. </>}I’m working through the California Proficiency Program while building my companies.</p>
      <dl className="folio-rows r">
        <div><dt><External href="https://foremake.com/">Foremake, Inc.</External></dt><dd>I incorporated Foremake and plan for it to own a majority stake in Vraelis. My long-term goal is to take Foremake public.</dd></div>
        <div id="nio"><dt><External href="https://nio.trade/">NIO Trade</External></dt><dd>I joined the founding advisory board to help with partnerships and introductions.</dd></div>
        <div><dt>Academy</dt><dd>Finalist for the founding class of the Andreessen Horowitz Academy.</dd></div>
      </dl>
      {"age" in audience && <div className="folio-inline folio-archive r">
        <External href="/evidence/yc-email.webp">YC response</External>
        <External href="/evidence/linkedin-october-2026.webp">Restored profile</External>
        <External href="/evidence/tiny-lab-thumbnail.jpg">Tiny Lab thumbnail</External>
      </div>}
    </div>
  </div>;
}

function Contact({ privateView }: { privateView: boolean }) {
  return <section className="slide center last" id="contact" data-chapter="Contact" tabIndex={-1} aria-labelledby="contact-title">
    <h2 className="quote r" id="contact-title">Get in touch.</h2>
    {privateView ? <>
      <a className="contact-mail r" href="mailto:nishanth@foremake.com">nishanth@foremake.com</a>
      <nav className="folio-directory r" aria-label="Profiles and companies">
        <External href="https://www.linkedin.com/in/beamed/">LinkedIn</External>
        <External href="https://github.com/sansxelt">GitHub</External>
        <External href="https://x.com/nishanthdasari">X</External>
        <External href="https://create.roblox.com/talent/creators/5715923454">Roblox</External>
        <External href="https://foremake.com/">Foremake</External>
        <External href="https://vraelis.com/">Vraelis</External>
        <External href="https://www.linkedin.com/in/beamed/details/projects/">Projects</External>
        <External href="https://www.linkedin.com/in/beamed/details/experience/">Experience</External>
      </nav>
    </> : <>
      <p className="body r">Reply where I shared this portfolio, or use your password for my direct contact details.</p>
      <nav className="folio-directory r" aria-label="Contact options">
        <a href="/#contact">Direct contact<Arrow direction="right" /></a>
        <External href="https://vraelis.com/contact?topic=general">Contact Vraelis</External>
        <External href="https://foremake.com/">Foremake</External>
        <External href="https://vraelis.com/">Vraelis</External>
      </nav>
    </>}
  </section>;
}

export default function Portfolio(audience: Audience) {
  const basePath = "share" in audience ? "/" + audience.share + "/evidence" : "/evidence";
  return <>
    <Scene />
    <Navigation />
    <main className="folio">
      <section className="slide hero" id="top" data-chapter="Intro" aria-label="Introduction">
        <h1 className="statement hero-statement r">I taught myself<br /><span className="glow">Lua at 11.</span></h1>
        <p className="body r">I wrote my first scripts for Blood Nation on Roblox. Today I build security software for robots.</p>
        <a className="folio-next r" href="#now">See what I’m building<Arrow direction="down" /></a>
      </section>
      <CurrentWork />
      <GameWork basePath={basePath} />
      <Background basePath={basePath} />
      <section className="chapter" id="me" data-chapter="About me" aria-labelledby="me-title">
        <About audience={audience} />
        <Contact privateView={"age" in audience} />
      </section>
    </main>
    <div className="hud" aria-hidden="true">
      <span className="hud-chapter">Intro</span>
      <span className="hud-count" />
      <span className="hud-bar"><i /></span>
    </div>
    <Presentation />
  </>;
}
