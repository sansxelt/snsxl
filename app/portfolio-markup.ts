// Current profile facts reconciled with the owner-supplied LinkedIn PDF and expanded profile text on 2026-11-14.
// See docs/profile-content-audit.md for source scope and retained historical material.
export const portfolioMarkup = `
<a class="skip" href="#now">Skip to content</a>
<header class="topbar"><a class="topbar-name" href="#top">Nishanth Dasari</a><nav class="topbar-nav" aria-label="Chapters"><span class="topbar-pill" aria-hidden="true"></span><a href="#now"><span class="n">01</span>Now</a><a href="#proof"><span class="n">02</span>Proof</a><a href="#path"><span class="n">03</span>Path</a><a href="#me"><span class="n">04</span>Me</a></nav><a class="topbar-cta" href="https://www.linkedin.com/in/beamed/" target="_blank" rel="noopener noreferrer">Contact</a><a class="topbar-mail" href="mailto:nishanth@foremake.com" aria-label="Email Nishanth"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.5h16v11H4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"></path><path d="M4.5 7l7.5 6 7.5-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg></a><span class="topbar-progress" aria-hidden="true"><i></i></span></header>
<main>

<section class="slide hero" id="top" data-chapter="Intro" aria-label="Introduction">
  <h2 class="statement hero-statement r">{{AGE_LINE}} I’ve been building <span class="glow">since I was 11.</span></h2>
  <div class="hero-facts r">
    <div class="card"><strong><span class="count" data-to="12.5" data-dec="1">12.5</span>B+ visits</strong><span>Lifetime visits on the Roblox games I’ve built and worked on.</span></div>
    <div class="card"><strong>Founder &amp; CEO, Vraelis</strong><span>Identity and provenance for physical AI.</span></div>
    <div class="card"><strong>Stanford Pre-Collegiate</strong><span>Product Design at 14, with full tuition aid.</span></div>
  </div>
</section>

<section class="chapter" id="now" data-chapter="Building now" aria-labelledby="now-title">
  <div class="slide">
    <p class="kicker r">Building now</p>
    <h2 class="display r" id="now-title">From games to<br><span class="dim">companies.</span></h2>
    <p class="body r">Games came first, then security and child safety. Today I’m Founder and CEO of <a href="https://vraelis.com/" target="_blank" rel="noopener noreferrer">Vraelis</a>, building identity and provenance for physical AI. I also serve as Executive Partner at <a href="https://foremake.com/" target="_blank" rel="noopener noreferrer">Foremake</a>, the holding company behind it.</p>
  </div>

  <div class="slide">
    <p class="kicker r">Foremake, Inc.</p>
    <h3 class="statement r">Foremake. <span class="dim">A holding company.</span></h3>
    <p class="body r">I founded Foremake and now serve as Executive Partner. It is the umbrella brand building and backing technology companies, including Vraelis. I lead product development and daily operations, funded by my earlier work. Previously named Zarkyr.</p>
    <div class="cards two r">
      <div class="card partner"><small>Attended, 2026</small><b>Supabase Select</b></div>
      <div class="card partner"><small>Invited, 2026</small><b>Cloudflare Connect</b></div>
    </div>
    <p class="fine r">I spent my sixteenth birthday, October 21, 2026, at Resend Forward and an a16z speedrun dinner in San Francisco. I also attended Vercel Ship SF.</p>
    <div class="proof-links left r"><a class="go" href="https://foremake.com/" target="_blank" rel="noopener noreferrer">Foremake ↗</a><a class="go" href="https://www.linkedin.com/in/beamed/recent-activity/all/" target="_blank" rel="noopener noreferrer">Event posts on LinkedIn ↗</a></div>
  </div>

  <div class="slide">
    <p class="kicker r">Vraelis, Founder &amp; CEO, July 2026–present</p>
    <h3 class="statement r">Identity and provenance <span class="glow">for physical AI.</span></h3>
    <p class="body r">I’m building Vraelis around the identity of AI systems: which model was approved, what changed, and what a machine reports running. The work spans model integrity, machine trust and evidence for physical systems.</p>
    <dl class="project-notes r"><div><dt>Shipping</dt><dd><a href="https://vraelis.com/prompto" target="_blank" rel="noopener noreferrer">Prompto</a> checks model files against a saved baseline and lets you inspect changes in its crystal viewer. Browser checks and command-line tools are also available.</dd></div><div><dt>In development</dt><dd><a href="https://vraelis.com/contour" target="_blank" rel="noopener noreferrer">Contour</a> connects an approved model release to what a receiving runtime reports loading. Its ONNX CPU experiment has internal tests.</dd></div><div><dt>Imprint</dt><dd>In the <a href="https://vraelis.com/imprint" target="_blank" rel="noopener noreferrer">Imprint preview</a>, you can give two controllers the same sensor fault, replay their first different decision and <a href="https://vraelis.com/imprint-workspace/reports/controller-comparison/shipping-report.pdf" target="_blank" rel="noopener noreferrer">compare the stopping outcomes</a>.</dd></div></dl>
    <div class="proof-links left r"><a class="go" href="https://vraelis.com/" target="_blank" rel="noopener noreferrer">Vraelis ↗</a><a class="go" href="https://vraelis.com/roadmap" target="_blank" rel="noopener noreferrer">Product roadmap ↗</a><a class="go" href="https://docs.vraelis.com/evidence-and-observations" target="_blank" rel="noopener noreferrer">Contour evidence ↗</a><a class="go" href="https://vraelis.com/download" target="_blank" rel="noopener noreferrer">Prompto downloads ↗</a></div>
  </div>

  <div class="slide" id="ventures">
    <p class="kicker r">Ventures and advisory roles</p>
    <h3 class="statement r">Vraelis &amp; <span class="glow" id="nio">NIO Trade.</span></h3>
    <p class="body r">Solo founder of Vraelis under Foremake, participating in Stripe Startups and targeting a $3M pre-seed by the end of Q2 2027 following discussions with Nassau Street Partners. This is a fundraising target, not a statement that funds have been received.</p>
    <p class="body r">Founding board member (advisory) at NIO Trade, focused on founder perspective, partnerships and introductions. A founder-supplied acceptance-email screenshot dated December 4, 2026 describes approval of the application to the Founding Partner Program and an advisory role. The original email has not been independently authenticated.</p>
    <div class="proof-links left r"><a class="go" href="https://vraelis.com/news/financing-update" target="_blank" rel="noopener noreferrer">Financing update ↗</a><a class="go" href="https://nio.trade/" target="_blank" rel="noopener noreferrer">NIO Trade ↗</a><a class="go" href="https://www.linkedin.com/in/beamed/details/experience/" target="_blank" rel="noopener noreferrer">LinkedIn experience ↗</a></div>
  </div>
</section>

<section class="chapter" id="proof" data-chapter="Proof at scale" aria-labelledby="proof-title">
  <div class="slide">
    <p class="kicker r">Proof at scale</p>
    <h2 class="display r" id="proof-title">Shipped to<br><span class="dim">millions.</span></h2>
    <p class="body r">Games I built and contributed to reached billions of visits. I created and sold 75+ games and templates, own 417 RBXL project files and report approximately 50 additional public and private projects. I retain equity interests in several studios.</p>
  </div>

  <div class="slide center">
    <p class="visit-date r" aria-hidden="true">Recorded total</p>
    <p class="big-num visits" data-to="12500000000" aria-label="12.5 billion">0</p>
    <p class="big-caption r">visits across games I directly built and contributed to.</p>
    <p class="body r"><strong>20M+ group memberships</strong> across communities associated with that work.</p>
    <p class="fine r">Lifetime visits include repeat visits.</p>
    <div class="proof-links r"><a class="go verified" href="https://create.roblox.com/talent/creators/5715923454" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l2.6 1.9 3.2-.1 1 3 2.6 1.9-1 3.1 1 3.1-2.6 1.9-1 3-3.2-.1L12 22.2l-2.6-1.9-3.2.1-1-3-2.6-1.9 1-3.1-1-3.1 2.6-1.9 1-3 3.2.1z"></path><path d="M8.2 12.3l2.5 2.5 5.1-5.3" fill="none" stroke="#0b0d12" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg>Roblox portfolio ↗</a></div>
  </div>

  <div class="slide">
    <p class="kicker r">Wider studio experience, Do Big Studios + Quataun</p>
    <h3 class="statement r">The wider scale <span class="dim">of the teams I joined.</span></h3>
    <div class="stats two r"><div class="card stat"><b>43.5B+</b><span>combined studio-portfolio visits</span></div><div class="card stat"><b>164M+</b><span>combined group memberships</span></div></div>
    <p class="body r">I worked with <a href="https://www.linkedin.com/in/beamed/details/experience/" target="_blank" rel="noopener noreferrer">developers affiliated with Do Big Studios</a> and in <a href="/evidence/quataun-role.jpg" target="_blank" rel="noopener noreferrer">operations at Quataun</a>.</p>
    <p class="fine r">Do Big Studios: 38B visits and 145M+ memberships. Quataun: 5.5B+ visits and 19M+ memberships. Combined studio figures may include overlapping games and memberships.</p>
  </div>

  <div class="slide" id="synapse">
    <p class="kicker r">Synapse X contributor, May 2023–October 2024</p>
    <h3 class="statement r">Roblox exploit execution. <span class="dim">Security research.</span></h3>
    <p class="body r">I joined <a href="https://x.synapse.to" target="_blank" rel="noopener noreferrer">Synapse X</a> at 12 as a contributor. I worked with the team on software development, reverse engineering and compatibility as the Roblox client changed. I report retaining a 15% equity interest before the project shut down.</p>
    <div class="stats two r"><div class="card stat"><b>8.5M+</b><span>reported project downloads</span></div><div class="card stat"><b>1.7M+</b><span>reported authorized users</span></div></div>
    <div class="proof-links left r"><a class="go" href="https://x.com/4Lulzy/status/2105738514021437881" target="_blank" rel="noopener noreferrer">Project reference ↗</a><a class="go" href="https://x.synapse.to" target="_blank" rel="noopener noreferrer">Shutdown message ↗</a><a class="go" href="https://www.linkedin.com/in/beamed/details/projects/" target="_blank" rel="noopener noreferrer">LinkedIn project details ↗</a></div>
  </div>

  <div class="slide" id="easi">
    <p class="kicker r">EASI Child-Safety &amp; Cross-Experience Ban System, March–May 2025</p>
    <h3 class="statement r">Built to <span class="glow">keep kids safe.</span></h3>
    <p class="body r">I helped build and integrate a shared child-safety system for Roblox developers, connecting participating games to <a href="https://x.com/ModForDummies/status/1968072010778759389" target="_blank" rel="noopener noreferrer">EASI</a>’s moderation database: screening joining accounts, enforcing bans and generating structured incident records for review.</p>
    <dl class="project-notes r"><div><dt>Scale</dt><dd>500K+ reported account bans across 14K+ Roblox experiences.</dd></div><div><dt>Contribution</dt><dd>Worked with Ruben Sim and the EASI reporting network to route account details, behavioral evidence and supporting records for investigation and escalation through Roblox’s official reporting channels.</dd></div></dl>
    <div class="proof-links left r"><a class="go" href="https://x.com/ModForDummies/status/1968072010778759389" target="_blank" rel="noopener noreferrer">What EASI is ↗</a><a class="go" href="https://erpsearcher.com" target="_blank" rel="noopener noreferrer">EASI integration ↗</a><a class="go" href="https://www.linkedin.com/in/beamed/details/projects/" target="_blank" rel="noopener noreferrer">LinkedIn project details ↗</a></div>
  </div>

  <div class="slide">
    <p class="kicker r">Games and communities</p>
    <div class="stats three r">
      <div class="card stat"><b><span class="count" data-to="75">75</span>+</b><span>games and templates sold</span></div>
      <div class="card stat"><b><span class="count" data-to="20">20</span>M+</b><span>memberships across communities associated with my Roblox work</span></div>
      <div class="card stat"><b><span class="count" data-to="5">5</span></b><span>development groups credited across four years</span></div>
    </div>
    <p class="fine r">Contributor in <a href="https://www.roblox.com/communities/5693735/Hexagon-Development-Community" target="_blank" rel="noopener noreferrer">Hexagon Development Community</a> and <a href="https://www.roblox.com/communities/35541084/linh" target="_blank" rel="noopener noreferrer">/linh</a>. Former Technical Contributor and CTO at <a href="https://www.roblox.com/communities/35210397/Tiny-Lab-Studios" target="_blank" rel="noopener noreferrer">Tiny Lab Studios</a>. Founder of <a href="https://www.roblox.com/communities/35744692/Sansxel-Games" target="_blank" rel="noopener noreferrer">Sansxel Games</a>. Some work shipped under buyers’ names.</p>
    <div class="proof-links left r"><a class="go" href="https://www.roblox.com/communities/35744692/Sansxel-Games" target="_blank" rel="noopener noreferrer">Sansxel Games ↗</a><a class="go" href="https://www.roblox.com/communities/35210397/Tiny-Lab-Studios" target="_blank" rel="noopener noreferrer">Tiny Lab Studios ↗</a><a class="go" href="https://www.linkedin.com/in/beamed/details/experience/" target="_blank" rel="noopener noreferrer">Roles and attached evidence ↗</a></div>
  </div>
  <div class="slide">
    <p class="kicker r">Tiny Lab Studios, September 2025–March 2026</p>
    <h3 class="statement r">Technical contributor <span class="glow">and CTO</span></h3>
    <p class="body r">I contributed to Tiny Lab Studios, an umbrella of Roblox groups with games reaching more than 2.5 billion visits.</p>
    <div class="role-proof-grid tiny-proof r"><figure class="role-proof"><a href="/evidence/tiny-lab-role.jpg" target="_blank" rel="noopener noreferrer" aria-label="Open Tiny Lab Studios role screenshot"><img src="/evidence/tiny-lab-role.jpg" alt="Tiny Lab Studios Owners list showing yksansxel and Tw1" width="1240" height="1269" loading="lazy" decoding="async"></a><figcaption>Tiny Lab Studios role screenshot. <a href="/evidence/tiny-lab-role.jpg" target="_blank" rel="noopener noreferrer">Open original ↗</a></figcaption></figure><figure class="role-proof"><a href="/evidence/tiny-lab-thumbnail.jpg" target="_blank" rel="noopener noreferrer" aria-label="Open Tiny Lab Studios thumbnail"><img src="/evidence/tiny-lab-thumbnail.jpg" alt="Smaller uploaded version of the Tiny Lab Studios Owners list" width="156" height="160" loading="lazy" decoding="async"></a><figcaption>Tiny Lab Studios thumbnail. <a href="/evidence/tiny-lab-thumbnail.jpg" target="_blank" rel="noopener noreferrer">Open original ↗</a></figcaption></figure></div>
    <div class="proof-links left r"><a class="go" href="https://www.linkedin.com/in/beamed/details/experience/" target="_blank" rel="noopener noreferrer">Role and evidence on LinkedIn ↗</a><a class="go" href="https://www.roblox.com/communities/35210397/Tiny-Lab-Studios" target="_blank" rel="noopener noreferrer">Tiny Lab Studios ↗</a></div>
  </div>
  <div class="slide">
    <p class="kicker r">Tiny Lab Studios, Recent work</p>
    <h3 class="statement r">Back to building <span class="glow">games.</span></h3>
    <p class="body r">As a Tiny Lab Studios co-founder, I shared the launch of <a href="https://pushparty.io" target="_blank" rel="noopener noreferrer">Push Party</a> and its first-day growth: 5.5K daily active users and more than 11K welcome badges claimed.</p>
    <p class="fine r">Launch figures reported in my LinkedIn post. These are activity and badge counts, not a retention measurement.</p>
    <div class="proof-links left r"><a class="go" href="https://pushparty.io" target="_blank" rel="noopener noreferrer">Play Push Party ↗</a><a class="go" href="https://www.linkedin.com/in/beamed/recent-activity/all/" target="_blank" rel="noopener noreferrer">Launch updates on LinkedIn ↗</a></div>
  </div>
  <div class="slide">
    <p class="kicker r">Hexagon Development Community, December 2023–February 2024</p>
    <h3 class="statement r">Evade. <span class="dim">The original credit.</span></h3>
    <div class="role-proof-grid single wide-proof r"><figure class="role-proof"><a href="/evidence/evade-role.jpg" target="_blank" rel="noopener noreferrer" aria-label="Open Evade contributor announcement"><img src="/evidence/evade-role.jpg" alt="December 27, 2023 Discord announcement listing yksansxel among Evade QA, build and development contributors" width="918" height="298" loading="lazy" decoding="async"></a><figcaption>Evade contributor announcement. <a href="/evidence/evade-role.jpg" target="_blank" rel="noopener noreferrer">Open original ↗</a></figcaption></figure></div>
    <a class="go r" href="https://www.linkedin.com/in/beamed/details/experience/" target="_blank" rel="noopener noreferrer">LinkedIn experience and media ↗</a>
  </div>
  <div class="slide">
    <p class="kicker r">Roblox, Role screenshots</p>
    <h3 class="statement r">Operations <span class="dim">and quality assurance.</span></h3>
    <div class="role-proof-grid r"><figure class="role-proof"><a href="/evidence/quataun-role.jpg" target="_blank" rel="noopener noreferrer" aria-label="Open Quataun, Operation Manager"><img src="/evidence/quataun-role.jpg" alt="Quataun group showing yksansxel in the Operation Manager role" width="221" height="480" loading="lazy" decoding="async"></a><figcaption>Quataun, Operation Manager. <a href="/evidence/quataun-role.jpg" target="_blank" rel="noopener noreferrer">Open original ↗</a></figcaption></figure><figure class="role-proof"><a href="/evidence/secretverse-role.jpg" target="_blank" rel="noopener noreferrer" aria-label="Open SecretVerse Studio, QA Manager"><img src="/evidence/secretverse-role.jpg" alt="SecretVerse Studio group showing yksansxel in the QA Manager role" width="221" height="480" loading="lazy" decoding="async"></a><figcaption>SecretVerse Studio, QA Manager. <a href="/evidence/secretverse-role.jpg" target="_blank" rel="noopener noreferrer">Open original ↗</a></figcaption></figure></div>
    <a class="go r" href="https://www.linkedin.com/in/beamed/details/experience/" target="_blank" rel="noopener noreferrer">LinkedIn experience and media ↗</a>
  </div>
  <div class="slide">
    <p class="kicker r">Roblox, Portfolio media</p>
    <h3 class="statement r">Games <span class="dim">and templates.</span></h3>
    <div class="role-proof-grid single r"><figure class="role-proof"><a href="/evidence/roblox-templates.png" target="_blank" rel="noopener noreferrer" aria-label="Open Game templates shared on LinkedIn"><img src="/evidence/roblox-templates.png" alt="LinkedIn media panel showing Find The Button, Scroll A Game Template and Grow a Farm Game Template" width="1023" height="918" loading="lazy" decoding="async"></a><figcaption>Game templates shared on LinkedIn. <a href="/evidence/roblox-templates.png" target="_blank" rel="noopener noreferrer">Open original ↗</a></figcaption></figure></div>
    <div class="proof-links left r"><a class="go r" href="https://www.linkedin.com/in/beamed/details/experience/" target="_blank" rel="noopener noreferrer">LinkedIn experience and media ↗</a><a class="go r" href="https://create.roblox.com/talent/creators/5715923454" target="_blank" rel="noopener noreferrer">Roblox portfolio ↗</a></div>
  </div>
</section>

<section class="chapter" id="path" data-chapter="The path" aria-labelledby="path-title">
  <div class="slide">
    <p class="kicker r">The path</p>
    <h2 class="display r" id="path-title">Self-taught.<br><span class="dim">From zero, twice.</span></h2>
  </div>

  <div class="slide">
    <p class="kicker r">Part one: games</p>
    <div class="steps rail r">
      <div class="card step"><em>2019</em><b>Player first</b><span>Joined Roblox as a player.</span></div>
      <div class="card step"><em>May 2022</em><b>Learned Lua at 11</b><span>Blood Nation: scripting, models and combat systems.</span></div>
      <div class="card step"><em>Oct 2023</em><b>First billion</b><span>Games I’d contributed to passed one billion visits.</span></div>
      <div class="card step"><em>2024</em><b>Lost everything</b><span>Account deleted. Rebuilt my portfolio and planned Scraplings.</span></div>
    </div>
  </div>

  <div class="slide">
    <p class="kicker r">Experience beyond my companies</p>
    <h3 class="statement r">Systems, strategy <span class="dim">and leadership.</span></h3>
    <div class="steps rail three experience-cards r">
      <div class="card step"><em>Dec 2023 – Feb 2024</em><b><a href="https://www.roblox.com/communities/5693735/Hexagon-Development-Community" target="_blank" rel="noopener noreferrer">Technical contributor, Evade</a></b><span>Contract work with Hexagon Development Community using Visual Studio Code and Rojo. <a href="/evidence/evade-role.jpg" target="_blank" rel="noopener noreferrer">Contributor announcement ↗</a></span></div>
      <div class="card step"><em>Sep – Nov 2025</em><b><a href="https://www.linkedin.com/in/beamed/details/experience/" target="_blank" rel="noopener noreferrer">Industry Expert Consultant, AlphaSights</a></b><span>Recruited at 14 for paid Roblox consulting on game development and monetization strategy.</span></div>
      <div class="card step"><em>Oct 2022 – May 2025</em><b><a href="#youth-engagement">Student Advisor, Youth Engagement</a></b><span>275 volunteer hours through a school program advising the U.S. Department of Education on student mental health, school safety and substance abuse prevention.</span></div>
    </div>
    <a class="go r" href="https://www.linkedin.com/in/beamed/details/experience/" target="_blank" rel="noopener noreferrer">Full experience ↗</a>
  </div>
  <div class="slide" id="youth-engagement">
    <p class="kicker r">Volunteering, October 2022–May 2025</p>
    <h3 class="statement r">Student Advisor. <span class="dim">Youth Engagement.</span></h3>
    <p class="body r">Through a school program, I advised the U.S. Department of Education on student mental health, school safety and substance abuse prevention.</p>
    <dl class="project-notes r"><div><dt>Commitment</dt><dd>275 hours of volunteer service.</dd></div><div><dt>Focus</dt><dd>Bringing a student perspective to the issues affecting young people at school.</dd></div></dl>
    <div class="proof-links left r"><a class="go" href="https://www.linkedin.com/in/beamed/details/volunteering-experiences/" target="_blank" rel="noopener noreferrer">LinkedIn volunteer experience ↗</a><a class="go" href="https://www.ed.gov/" target="_blank" rel="noopener noreferrer">U.S. Department of Education ↗</a></div>
  </div>
  <div class="slide">
    <p class="kicker r">Experience, 2025–2026</p>
    <h3 class="statement r">From operations <span class="dim">to building Vraelis.</span></h3>
    <div class="steps rail three experience-cards r">
      <div class="card step"><em>May–July 2026, Remote</em><b>Quality Assurance Manager, Do Big Studios</b><span>Transferred from Quataun. Studio portfolio: 38B visits and 145M+ members. Left to build Vraelis. <a href="/evidence/secretverse-role.jpg" target="_blank" rel="noopener noreferrer">QA role screenshot ↗</a></span></div>
      <div class="card step"><em>April–May 2026, Remote</em><b>Operations Manager, Quataun</b><span>Joined after retiring from active Roblox entrepreneurship. Company portfolio: 5.5B+ visits and 19M+ members. <a href="/evidence/quataun-role.jpg" target="_blank" rel="noopener noreferrer">Operations role screenshot ↗</a></span></div>
      <div class="card step"><em>July–August 2025, California, Remote</em><b><a href="https://www.linkedin.com/in/beamed/details/experience/" target="_blank" rel="noopener noreferrer">Research Intern, Analog Devices</a></b><span>Researched the design portion of circuit testing and component analysis.</span></div>
    </div>
    <a class="go r" href="https://www.linkedin.com/in/beamed/details/experience/" target="_blank" rel="noopener noreferrer">Roles and evidence on LinkedIn ↗</a>
  </div>
  <div class="slide">
    <p class="kicker r">Roblox, May 2022–April 2026</p>
    <h3 class="statement r">Four years <span class="dim">of building and shipping.</span></h3>
    <p class="body r">Technical multi-venture entrepreneur across games and communities with 12.5B+ visits, 20M+ memberships and 75+ games sold. That role ended in April 2026; I retain equity interests. More recently, I’ve shared new work as a Tiny Lab Studios co-founder.</p>
    <dl class="project-notes r"><div><dt>Tiny Lab Studios</dt><dd>Technical Contributor and CTO, September 2025–March 2026. An umbrella of Roblox groups with games reaching 2.5B+ visits.</dd></div><div><dt>Hexagon Development Community</dt><dd>Contract Technical Contributor, December 2023–February 2024. Asset-management integration for a community with 7M+ members and 10B+ visits.</dd></div></dl>
    <a class="go r" href="https://www.linkedin.com/in/beamed/details/experience/" target="_blank" rel="noopener noreferrer">Roblox roles and evidence ↗</a>
  </div>
  <div class="slide">
    <p class="kicker r">Sansxel Tech, July 2024–January 2025</p>
    <h3 class="statement r">An early venture <span class="dim">in hardware and design.</span></h3>
    <p class="body r">Founded at 13 as an independent hardware and product-design venture, generating four-figure revenue. The project is inactive; its original site remains as an archive.</p>
    <a class="go r" href="https://ninjaboiii007.wixsite.com/mysite" target="_blank" rel="noopener noreferrer">Original project site ↗</a><a class="go r" href="https://www.linkedin.com/in/beamed/details/projects/" target="_blank" rel="noopener noreferrer">LinkedIn projects ↗</a>
  </div>
  <div class="slide center">
    <p class="kicker r">July 18, 2025, age 14</p>
    <h3 class="statement r">Product Design at Stanford. <span class="glow">Full tuition aid.</span></h3>
    <p class="body r">Completed Stanford Pre-Collegiate Summer Institutes at 14, before high school. Also reports a NASA Space Apps award and a former research internship at Analog Devices.</p>
    <a class="evidence evidence-certificate r" href="/evidence/stanford.webp" target="_blank" rel="noopener" aria-label="Open Stanford completion certificate"><img src="/evidence/stanford.webp" alt="Nishanth Dasari’s Stanford Pre-Collegiate Product Design completion certificate, dated July 18, 2025" width="1209" height="925" loading="lazy" decoding="async"></a>
    <div class="proof-links r"><a class="go" href="https://summerinstitutes.spcs.stanford.edu/" target="_blank" rel="noopener noreferrer">Stanford Pre-Collegiate Summer Institutes ↗</a><a class="go" href="https://www.linkedin.com/in/beamed/details/honors/" target="_blank" rel="noopener noreferrer">LinkedIn honor ↗</a></div>
  </div>

  <div class="slide">
    <p class="kicker r">Part two: security, then companies</p>
    <div class="steps rail three r">
      <div class="card step"><em>2023–2025</em><b>From games to security and safety</b><span>Contributed to Synapse X from May 2023 to October 2024. EASI child-safety integration, March–May 2025.</span></div>
      <div class="card step"><em>Jul–Sep 2026</em><b>Started building companies</b><span>Vraelis in July, Foremake in September.</span></div>
      <div class="card step"><em>Aug 28, 2026</em><b>YC declined an interview</b><span>Vraelis’s Fall 2026 application wasn’t selected. I kept building.</span></div>
    </div>
    <a class="evidence evidence-email r" href="/evidence/yc-email.webp" target="_blank" rel="noopener" aria-label="Open the original YC application email"><img src="/evidence/yc-email.webp" alt="Y Combinator email saying Nishanth’s startup was not selected for an interview, August 28, 2026" width="1707" height="467" loading="lazy" decoding="async"></a>
  </div>
</section>

<section class="chapter" id="me" data-chapter="Who I am" aria-labelledby="me-title">
  <div class="slide">
    <p class="kicker r">Who I am</p>
    <h2 class="display r" id="me-title">Born 30 minutes<br><span class="dim">from Roblox HQ.</span></h2>
    <p class="body r">Born in Mountain View; raised in Northern California. I live in Folsom now.</p>
    <p class="body r"><a href="https://www.linkedin.com/in/beamed/details/education/" target="_blank" rel="noopener noreferrer">Vista del Lago High School</a>, August 2025–May 2029 (expected). Pre-calculus and honors chemistry alongside my company work.</p>
    <p class="body r">I still play Roblox. Away from the keyboard, I’m with friends.</p>
  </div>

  <div class="slide">
    <p class="kicker r">Still building</p>
    <h3 class="statement r">Setbacks happen. <span class="glow">I keep building.</span></h3>
    <p class="body r">My Roblox account and portfolio disappeared in 2024. I rebuilt and started planning Scraplings.</p>
    <p class="body r">LinkedIn suspended my account at 15. It’s restored now: <a href="https://www.linkedin.com/in/beamed/" target="_blank" rel="noopener noreferrer">my profile is back online</a>.</p>
    <figure class="evidence-history r"><a class="evidence evidence-profile" href="/evidence/linkedin-october-2026.webp" target="_blank" rel="noopener" aria-label="Open restored LinkedIn profile screenshot"><img src="/evidence/linkedin-october-2026.webp" alt="Restored LinkedIn profile in October 2026 showing Nishanth Dasari as Founder and CEO of Foremake, Inc." width="870" height="492" loading="lazy" decoding="async"></a><figcaption>Restored profile, October 2026.</figcaption></figure>
  </div>

  <div class="slide center">
    <p class="kicker r">What’s next</p>
    <h3 class="statement r">Already building. <span class="glow">Ready to go further.</span></h3>
    <p class="body r">I’m especially interested in <a href="https://www.ycombinator.com/apply" target="_blank" rel="noopener noreferrer">Y Combinator’s Winter 2027 batch (W27)</a> and <a href="https://theacademysf.com/" target="_blank" rel="noopener noreferrer">the Horowitz Andreessen Academy</a>, the a16z-incubated school opening in September 2027. I want to build alongside ambitious founders and learn from people who’ve done it before.</p>

  </div>

  <div class="slide center last">
    <h3 class="quote r">Get in touch.</h3>
    <a class="contact-mail r" href="mailto:nishanth@foremake.com">nishanth@foremake.com</a>
    <div class="links r"><a href="https://www.linkedin.com/in/beamed/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="https://github.com/sansxelt" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://x.com/nishanthdasari" target="_blank" rel="noopener noreferrer">X ↗</a><a href="https://create.roblox.com/talent/creators/5715923454" target="_blank" rel="noopener noreferrer">Roblox ↗</a><a href="https://foremake.com/" target="_blank" rel="noopener noreferrer">Foremake ↗</a><a href="https://vraelis.com/" target="_blank" rel="noopener noreferrer">Vraelis ↗</a><a href="https://www.linkedin.com/in/beamed/details/projects/" target="_blank" rel="noopener noreferrer">Projects ↗</a><a href="https://www.linkedin.com/in/beamed/details/experience/" target="_blank" rel="noopener noreferrer">Experience ↗</a></div>
  </div>
</section>
</main>
<div class="hud" aria-hidden="true"><span class="hud-chapter">Intro</span><span class="hud-count"><b>01</b> of 28</span><span class="hud-bar"><i></i></span></div>`;
