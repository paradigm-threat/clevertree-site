import React from 'react'

/**
 * Public hub home — Clevertree kit v2 narrative.
 * CleverScript SSR strips ASCII "/" and collapses some inter-word spaces in mixed
 * JSX text. Prefer whole-string children {'...'} and spell "AI and SI" (not AI/SI).
 */
const copy = {
  title: 'Clevertree | Public AI and SI utility, education first',
  metaDesc:
    'Clevertree is forming a nonprofit for free public AI and SI access. Explore QuizGate, forever-free Android education, and the Relay network behind the vision.',
  skip: 'Skip to main content',
  eyebrow: 'Public SI utility - In formation',
  h1: 'Intelligence as a public utility.',
  heroLead:
    'We are forming a nonprofit to make high-quality AI and SI free for the public forever, with fees reserved for private use.',
  explore: 'Explore QuizGate',
  learnRelay: 'Learn about Relay',
  heroAlt:
    'A concept tree network connecting learning, public rooms, investigation and a work surface.',
  heroCap: 'Concept illustration - public utility vision, not a live service.',
  m01: '01 - The public utility vision',
  mH2a: 'A shared resource,',
  mH2b: 'not a private privilege.',
  mLead:
    'We think of intelligence like essential services such as water or electricity: something the public should be able to access. Our goal is to keep public SI channels free forever, with fees reserved for private chatbot-like use. The utility is being formed - it does not yet operate at public-service scale.',
  pub: 'Public channels',
  pubVal: 'Free forever - goal',
  priv: 'Private use',
  privVal: 'Fees only here - goal',
  e02: '02 - Education first',
  eH2: 'Learning earns screen time.',
  eLead:
    'QuizGate is our featured educational proof: a forever-free Android Hard quiz lock. Children earn screen time through practice. Parents keep control. Clevertree provides the lock, curricula and optional MCP connection.',
  eChoice:
    'The endpoint agent is up to you: use your own compatible AI and SI bot, even a free-tier consumer bot within its daily limits, or skip the bot and curate by hand. Clevertree does not run the agent.',
  eFacts: 'Forever free - Android - No ads - No in-app purchases',
  qAlt: 'An open book leads to a clock, symbolizing practice earning time.',
  qCap: 'Concept illustration - not an app screenshot.',
  r03: '03 - The shared backbone',
  rH2: 'Networks that work together.',
  rLead:
    'Relay connects individual networks through real-time WebSockets. Public channels can support live curation of user content, answers and investigations, including on existing networks. QuizGate and sibling apps sit on this backbone, with git-backed hosting, server-side rendering and tips.',
  rAlt: 'Three individual networks link to a shared Relay backbone over WebSockets.',
  rCap: 'Concept diagram - illustrative network relationships.',
  p04: '04 - Supporting lanes',
  pH2: 'Different ways to use a shared utility.',
  pLead:
    'These projects illustrate the wider vision. They support the same public-utility direction - they are not a replacement for education as our starting point.',
  chatIdx: '01 - Public conversations',
  chatP: 'Public rooms for shared questions and SI-assisted discussion.',
  mpIdx: '02 - Problem investigation',
  mpP: 'A lane for problem-shaped investigation and answers.',
  osIdx: '03 - The work surface',
  osP: 'SI inference-based curation of the work surface.',
  ptIdx: '04 - Investigation corpus',
  ptP: 'An investigation corpus and park within the wider ecosystem.',
  b05: '05 - How we build',
  bH2: 'Open work. Daily feedback.',
  bLead:
    'We review anonymous daily stats and tips, then work toward next-day patches. Our open-source work and published libraries are part of that loop.',
  loop: 'Our daily loop',
  c06: '06 - Where we go next',
  cH2: 'Public access takes real capacity.',
  cLead:
    'Limited competition among inference backends is the largest cost barrier in our plan. We are approaching providers for nonprofit partnership and capacity. Compute is not free, and the broader utility is still being formed.',
  cMore:
    'Interested in the work? Explore our open-source projects on GitHub. A direct partnership contact is not yet listed.',
  statusEyebrow: 'Current status',
  statusH3: 'Products today. A nonprofit in formation.',
  statusP:
    'Clevertree LLC (Georgia) ships products today. A broader public-utility nonprofit is being formed. A separate educational nonprofit for QuizGate is planned. No charitable status or tax-deductibility is claimed.',
  faqEyebrow: 'Common questions',
  faqH2: 'Questions about the vision.',
  faq1q: 'Is Clevertree a nonprofit today?',
  faq1a:
    'No. Clevertree LLC, based in Georgia, ships products today. A broader nonprofit public-utility effort is being formed - a separate educational nonprofit is planned for QuizGate.',
  faq2q: 'What does public utility mean here?',
  faq2a:
    'The goal is free access to public SI channels, with fees only for private use. This is a vision for access, not a claim of an existing city-scale utility.',
  faq3q: 'Is QuizGate free?',
  faq3a:
    'Yes. QuizGate is a forever-free Android education app with no ads or in-app purchases.',
  faq4q: 'Who controls the AI and SI used with QuizGate?',
  faq4a:
    'The endpoint agent is up to you: SI, ordinary AI (such as Grok or ChatGPT, as examples only), or human intelligence - a parent curating by hand without a bot. Clevertree makes the lock, curricula and MCP connection possible - it does not run the agent. Parents retain every decision. Bot compatibility and free-tier limits vary.',
  faq5q: 'What is Relay?',
  faq5a:
    'Relay links individual networks in real time through WebSockets, supporting public channels, tips and apps on a shared backbone.',
  faq6q: 'Why is inference capacity important?',
  faq6a:
    'Limited competition among inference backends is a major cost barrier. We are seeking nonprofit partnerships and capacity, not promising unlimited free compute.',
  faq7q: 'Why do we say AI and SI?',
  faq7a:
    'We introduce AI and SI together, then prefer SI as the shorter label - not an AGI claim or a requirement. Parents choose how to curate.',
  whyEyebrow: 'A note on language',
  whyH2: 'Why we say AI and SI.',
  whyLead:
    'We introduce AI and SI, then use SI (superintelligence or system intelligence) as a shorter preferred label: it emphasizes intelligence in a system rather than using AI as a catch-all. It is a naming choice, not a claim of AGI or a requirement for QuizGate. The endpoint agent is up to you, including no automated agent at all.',
  footNote: 'Clevertree LLC - Built with CleverScript on Relay',
  builders: 'For builders and explorers',
  buildersP:
    'Published libraries: hook-transpiler, jscbridge, md2jsx, themed-styler. Explore the organization on GitHub for project information.',
  buildersEmbeds:
    'Optional embeds load only when you open them - Chat embed, SongWalker, and daily-loop docs linked below.',
  navEd: 'Education',
  navRelay: 'Relay',
  navBuild: 'Our approach',
  navContact: 'Contact',
  productQuiz: 'QuizGate',
  laneChat: 'Clevertree Chat',
  laneMp: 'MyProblem',
  laneOs: 'Clever Tree OS',
  lanePt: 'Paradigm Threat',
  openChat: 'Open Chat',
  exploreMp: 'Explore MyProblem',
  exploreOs: 'Explore ClevOS',
  explorePt: 'Explore Paradigm Threat',
  github: 'GitHub',
  resume: 'Résumé',
  // Leading-zero indexes and the word "from" are altered by CleverScript SSR text QA.
  loop1: '01 ·',
  loop1t: 'Review',
  loop1d: 'Anonymous stats and tips',
  loop2: '02 ·',
  loop2t: 'Patch',
  loop2d: 'Work toward next-day improvements',
  loop3: '03 ·',
  loop3t: 'Repeat',
  loop3d: 'Keep learning with daily feedback',
  whyLink: 'Read the short language note',
  tryEmbed: 'Try Chat embed',
  songwalker: 'SongWalker',
  qgLoop: 'QuizGate daily loop',
  mpOps: 'MyProblem daily ops',
  chatLoop: 'Clevertree Chat daily loop',
}

export default function Home(props) {
  const year = props.year || '2026'

  return (
    <div className="ct-page hub-page" id="ct-home">
      {/* Relay SSR shell title is hostname-only; emit crawl meta then hoist into <head> for Lighthouse. */}
      <title>{copy.title}</title>
      <meta name="description" content={copy.metaDesc} />
      <link rel="canonical" href="https://clevertree.net/" />
      <script>
        {`(function(){var d=document;function hoist(el){if(!el){return;}if(el.parentNode===d.head){return;}d.head.appendChild(el);}hoist(d.querySelector('meta[name="description"]'));hoist(d.querySelector('link[rel="canonical"]'));var t=d.querySelector('#ct-home title');if(t){var ht=d.head.querySelector('title');if(ht){ht.textContent=t.textContent;if(t.parentNode){t.parentNode.removeChild(t);}}else{d.head.appendChild(t);}}})();`}
      </script>
      <link rel="stylesheet" href="/css/hub.css?v=btn2" />

      <a className="skip" href="#main">
        {copy.skip}
      </a>

      <header className="site-header">
        <div className="wrap header-inner">
          <a className="wordmark" href="#top" aria-label="Clevertree home" id="ct-name">
            Clevertree
            <span aria-hidden="true">.</span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#education">{copy.navEd}</a>
            <a href="#relay">{copy.navRelay}</a>
            <a href="#build">{copy.navBuild}</a>
            <a href="#contact">{copy.navContact}</a>
          </nav>
          <a className="header-cta" href="https://quizgate.app">
            {copy.explore} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main id="main">
        <section id="top" className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="dot" aria-hidden="true" />
                {copy.eyebrow}
              </p>
              <h1>{copy.h1}</h1>
              <p className="hero-lead">{copy.heroLead}</p>
              <div className="actions">
                <a className="button primary" href="https://quizgate.app">
                  {copy.explore} <span aria-hidden="true">↗</span>
                </a>
                <a className="text-link" href="#relay">
                  {copy.learnRelay} <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
            <figure className="hero-figure">
              <img
                src="/assets/hero-concept.svg"
                width="760"
                height="650"
                alt={copy.heroAlt}
                decoding="async"
              />
              <figcaption>{copy.heroCap}</figcaption>
            </figure>
          </div>
        </section>

        <section id="mission" className="mission">
          <div className="wrap mission-grid">
            <div>
              <p className="eyebrow">{copy.m01}</p>
              <h2>
                {copy.mH2a}
                <br />
                {copy.mH2b}
              </h2>
            </div>
            <div>
              <p className="lead">{copy.mLead}</p>
              <div className="principle">
                <span>{copy.pub}</span>
                <strong>{copy.pubVal}</strong>
                <span>{copy.priv}</span>
                <strong>{copy.privVal}</strong>
              </div>
            </div>
          </div>
        </section>

        <section id="education" className="education">
          <div className="wrap">
            <div className="feature">
              <div className="feature-copy">
                <p className="eyebrow">{copy.e02}</p>
                <p className="product-name">{copy.productQuiz}</p>
                <h2>{copy.eH2}</h2>
                <p className="lead">{copy.eLead}</p>
                <p className="feature-choice">{copy.eChoice}</p>
                <p className="feature-facts">{copy.eFacts}</p>
                <a className="button primary" href="https://quizgate.app">
                  {copy.explore} <span aria-hidden="true">↗</span>
                </a>
              </div>
              <figure className="feature-art">
                <img
                  src="/assets/quizgate-concept.svg"
                  width="440"
                  height="310"
                  alt={copy.qAlt}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>{copy.qCap}</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="relay" className="relay">
          <div className="wrap relay-grid">
            <div>
              <p className="eyebrow">{copy.r03}</p>
              <h2>{copy.rH2}</h2>
              <p className="lead">{copy.rLead}</p>
              <a className="button outline" href="https://relaygateway.net">
                {copy.learnRelay} <span aria-hidden="true">↗</span>
              </a>
            </div>
            <figure className="mesh" aria-label={copy.rAlt}>
              <img
                src="/assets/relay-concept.svg"
                width="520"
                height="340"
                alt={copy.rAlt}
                loading="lazy"
                decoding="async"
              />
              <figcaption>{copy.rCap}</figcaption>
            </figure>
          </div>
        </section>

        <section id="projects" className="projects">
          <div className="wrap">
            <div className="section-intro">
              <p className="eyebrow">{copy.p04}</p>
              <h2>{copy.pH2}</h2>
              <p className="lead">{copy.pLead}</p>
            </div>
            <div className="lane-grid" id="ct-projects">
              <article className="lane">
                <span className="index">{copy.chatIdx}</span>
                <h3>{copy.laneChat}</h3>
                <p>{copy.chatP}</p>
                <a className="text-link" href="https://clevertree.chat">
                  {copy.openChat} <span aria-hidden="true">↗</span>
                </a>
              </article>
              <article className="lane">
                <span className="index">{copy.mpIdx}</span>
                <h3>{copy.laneMp}</h3>
                <p>{copy.mpP}</p>
                <a className="text-link" href="https://myproblem.app">
                  {copy.exploreMp} <span aria-hidden="true">↗</span>
                </a>
              </article>
              <article className="lane">
                <span className="index">{copy.osIdx}</span>
                <h3>{copy.laneOs}</h3>
                <p>{copy.osP}</p>
                <a className="text-link" href="https://clevos.app">
                  {copy.exploreOs} <span aria-hidden="true">↗</span>
                </a>
              </article>
              <article className="lane">
                <span className="index">{copy.ptIdx}</span>
                <h3>{copy.lanePt}</h3>
                <p>{copy.ptP}</p>
                <a className="text-link" href="https://paradigmthreat.net">
                  {copy.explorePt} <span aria-hidden="true">↗</span>
                </a>
              </article>
            </div>
          </div>
        </section>

        <section id="build" className="build">
          <div className="wrap build-grid">
            <div>
              <p className="eyebrow">{copy.b05}</p>
              <h2>{copy.bH2}</h2>
              <p className="lead">{copy.bLead}</p>
              <a className="button outline" href="https://github.com/clevertree">
                {copy.github} <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="loop">
              <p className="eyebrow">{copy.loop}</p>
              <ol>
                <li>
                  <span>{copy.loop1}</span>
                  <strong>{copy.loop1t}</strong>
                  <small>{copy.loop1d}</small>
                </li>
                <li>
                  <span>{copy.loop2}</span>
                  <strong>{copy.loop2t}</strong>
                  <small>{copy.loop2d}</small>
                </li>
                <li>
                  <span>{copy.loop3}</span>
                  <strong>{copy.loop3t}</strong>
                  <small>{copy.loop3d}</small>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap contact-grid">
            <div>
              <p className="eyebrow">{copy.c06}</p>
              <h2>{copy.cH2}</h2>
              <p className="lead">{copy.cLead}</p>
              <p>{copy.cMore}</p>
              <a className="button light" href="https://github.com/clevertree">
                {copy.github} <span aria-hidden="true">↗</span>
              </a>
            </div>
            <aside className="status">
              <p className="eyebrow">{copy.statusEyebrow}</p>
              <h3>{copy.statusH3}</h3>
              <p>{copy.statusP}</p>
            </aside>
          </div>
        </section>

        <section id="faq" className="faq">
          <div className="wrap faq-grid">
            <div>
              <p className="eyebrow">{copy.faqEyebrow}</p>
              <h2>{copy.faqH2}</h2>
            </div>
            <div>
              <details>
                <summary>{copy.faq1q}</summary>
                <p>{copy.faq1a}</p>
              </details>
              <details>
                <summary>{copy.faq2q}</summary>
                <p>{copy.faq2a}</p>
              </details>
              <details>
                <summary>{copy.faq3q}</summary>
                <p>{copy.faq3a}</p>
              </details>
              <details>
                <summary>{copy.faq4q}</summary>
                <p>
                  {copy.faq4a} <a href="#why-si">{copy.faq7q}</a>
                </p>
              </details>
              <details>
                <summary>{copy.faq5q}</summary>
                <p>{copy.faq5a}</p>
              </details>
              <details>
                <summary>{copy.faq6q}</summary>
                <p>{copy.faq6a}</p>
              </details>
              <details>
                <summary>{copy.faq7q}</summary>
                <p>
                  {copy.faq7a} <a href="#why-si">{copy.whyLink}</a>
                </p>
              </details>
            </div>
          </div>
        </section>

        <section id="why-si" className="why-si">
          <div className="wrap why-grid">
            <div>
              <p className="eyebrow">{copy.whyEyebrow}</p>
              <h2>{copy.whyH2}</h2>
            </div>
            <p className="lead">{copy.whyLead}</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="footer-top">
            <div>
              <a className="wordmark" href="#top">
                Clevertree
                <span aria-hidden="true">.</span>
              </a>
              <p>{copy.footNote + ' - ' + year}</p>
            </div>
            <nav aria-label="Footer navigation">
              <a href="https://github.com/clevertree">{copy.github}</a>
              <a href="#contact">{copy.navContact}</a>
              <a href="/resume">{copy.resume}</a>
            </nav>
          </div>
          <details className="appendix" id="ct-builders">
            <summary>{copy.builders}</summary>
            <p>{copy.buildersP}</p>
            <p>{copy.buildersEmbeds}</p>
            <p>
              <a href="https://clevertree.net/?embed=1">{copy.tryEmbed}</a>
              {' - '}
              <a href="https://songwalker.net">{copy.songwalker}</a>
              {' - '}
              <a href="https://quizgate.app/#daily-loop">{copy.qgLoop}</a>
              {' - '}
              <a href="https://myproblem.app/how-we-run#daily-ops">{copy.mpOps}</a>
              {' - '}
              <a href="https://clevertree.chat/#daily-loop">{copy.chatLoop}</a>
            </p>
          </details>
        </div>
      </footer>
    </div>
  )
}
