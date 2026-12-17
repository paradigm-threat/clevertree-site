import React from 'react'

/**
 * Public hub home — Clevertree kit v2 narrative.
 * Static CSS: /css/hub.css. Embeds demoted to footer appendix (links only; no first-paint iframes).
 */
export default function Home(props) {
  const year = props.year || '2026'

  return (
    <div className="ct-page hub-page" id="ct-home">
      <link rel="stylesheet" href="/css/hub.css" />

      <a className="skip" href="#main">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="wrap header-inner">
          <a className="wordmark" href="#top" aria-label="Clevertree home" id="ct-name">
            Clevertree
            <span aria-hidden="true">.</span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#education">Education</a>
            <a href="#relay">Relay</a>
            <a href="#build">Our approach</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="header-cta" href="https://quizgate.app">
            Explore QuizGate <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main id="main">
        <section id="top" className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="dot" aria-hidden="true" />
                Public SI utility <span className="eyebrow-sep">{'∕'}</span> In formation
              </p>
              <h1>Intelligence as a public utility.</h1>
              <p className="hero-lead">
                We are forming a nonprofit to make high-quality {'AI∕SI'} free for the public forever,
                with fees reserved for private use.
              </p>
              <div className="actions">
                <a className="button primary" href="https://quizgate.app">
                  Explore QuizGate <span aria-hidden="true">↗</span>
                </a>
                <a className="text-link" href="#relay">
                  Learn about Relay <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
            <figure className="hero-figure">
              <img
                src="/assets/hero-concept.svg"
                width="760"
                height="650"
                alt="A concept tree network connecting learning, public rooms, investigation and a work surface."
                decoding="async"
              />
              <figcaption>Concept illustration — public utility vision, not a live service.</figcaption>
            </figure>
          </div>
        </section>

        <section id="mission" className="mission">
          <div className="wrap mission-grid">
            <div>
              <p className="eyebrow">{'01 ∕ The public utility vision'}</p>
              <h2>
                A shared resource,
                <br /> not a private privilege.
              </h2>
            </div>
            <div>
              <p className="lead">
                We think of intelligence like essential services such as water or electricity:
                something the public should be able to access. Our goal is to keep public SI
                channels free forever, with fees reserved for private chatbot-like use. The utility
                is being formed — it does not yet operate at public-service scale.
              </p>
              <div className="principle">
                <span>Public channels</span>
                <strong>Free forever · goal</strong>
                <span>Private use</span>
                <strong>Fees only here · goal</strong>
              </div>
            </div>
          </div>
        </section>

        <section id="education" className="education">
          <div className="wrap">
            <div className="feature">
              <div className="feature-copy">
                <p className="eyebrow">{'02 ∕ Education first'}</p>
                <p className="product-name">QuizGate</p>
                <h2>Learning earns screen time.</h2>
                <p className="lead">
                  QuizGate is our featured educational proof: a forever-free Android Hard quiz lock.
                  Children earn screen time through practice. Parents keep control. Clevertree
                  provides the lock, curricula and optional MCP connection.
                </p>
                <p className="feature-choice">
                  The endpoint agent is up to you: use your own compatible {'AI∕SI'} bot, even a free-tier
                  consumer bot within its daily limits, or skip the bot and curate by hand.
                  Clevertree does not run the agent.
                </p>
                <p className="feature-facts">
                  Forever free <span>·</span> Android <span>·</span> No ads <span>·</span> No in-app
                  purchases
                </p>
                <a className="button primary" href="https://quizgate.app">
                  Explore QuizGate <span aria-hidden="true">↗</span>
                </a>
              </div>
              <figure className="feature-art">
                <img
                  src="/assets/quizgate-concept.svg"
                  width="440"
                  height="310"
                  alt="An open book leads to a clock, symbolizing practice earning time."
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Concept illustration — not an app screenshot.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="relay" className="relay">
          <div className="wrap relay-grid">
            <div>
              <p className="eyebrow">{'03 ∕ The shared backbone'}</p>
              <h2>Networks that work together.</h2>
              <p className="lead">
                Relay connects individual networks through real-time WebSockets. Public channels can
                support live curation of user content, answers and investigations, including on
                existing networks. QuizGate and sibling apps sit on this backbone, with git-backed
                hosting, server-side rendering and tips.
              </p>
              <a className="button outline" href="https://relaygateway.net">
                Learn about Relay <span aria-hidden="true">↗</span>
              </a>
            </div>
            <figure className="mesh" aria-label="Concept diagram: individual networks link through Relay via WebSockets">
              <img
                src="/assets/relay-concept.svg"
                width="520"
                height="340"
                alt="Three individual networks link to a shared Relay backbone over WebSockets."
                loading="lazy"
                decoding="async"
              />
              <figcaption>Concept diagram — illustrative network relationships.</figcaption>
            </figure>
          </div>
        </section>

        <section id="projects" className="projects">
          <div className="wrap">
            <div className="section-intro">
              <p className="eyebrow">{'04 ∕ Supporting lanes'}</p>
              <h2>Different ways to use a shared utility.</h2>
              <p className="lead">
                These projects illustrate the wider vision. They support the same public-utility
                direction — they are not a replacement for education as our starting point.
              </p>
            </div>
            <div className="lane-grid" id="ct-projects">
              <article className="lane">
                <span className="index">{'01 ∕ Public conversations'}</span>
                <h3>Clevertree Chat</h3>
                <p>Public rooms for shared questions and SI-assisted discussion.</p>
                <a className="text-link" href="https://clevertree.chat">
                  Open Chat <span aria-hidden="true">↗</span>
                </a>
              </article>
              <article className="lane">
                <span className="index">{'02 ∕ Problem investigation'}</span>
                <h3>MyProblem</h3>
                <p>A lane for problem-shaped investigation and answers.</p>
                <a className="text-link" href="https://myproblem.app">
                  Explore MyProblem <span aria-hidden="true">↗</span>
                </a>
              </article>
              <article className="lane">
                <span className="index">{'03 ∕ The work surface'}</span>
                <h3>Clever Tree OS</h3>
                <p>SI inference-based curation of the work surface.</p>
                <a className="text-link" href="https://clevos.app">
                  Explore ClevOS <span aria-hidden="true">↗</span>
                </a>
              </article>
              <article className="lane">
                <span className="index">{'04 ∕ Investigation corpus'}</span>
                <h3>Paradigm Threat</h3>
                <p>An investigation corpus and park within the wider ecosystem.</p>
                <a className="text-link" href="https://paradigmthreat.net">
                  Explore Paradigm Threat <span aria-hidden="true">↗</span>
                </a>
              </article>
            </div>
          </div>
        </section>

        <section id="build" className="build">
          <div className="wrap build-grid">
            <div>
              <p className="eyebrow">{'05 ∕ How we build'}</p>
              <h2>Open work. Daily feedback.</h2>
              <p className="lead">
                We review anonymous daily stats and tips, then work toward next-day patches. Our
                open-source work and published libraries are part of that loop.
              </p>
              <a className="button outline" href="https://github.com/clevertree">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="loop">
              <p className="eyebrow">Our daily loop</p>
              <ol>
                <li>
                  <span>01</span>
                  <strong>Review</strong>
                  <small>Anonymous stats and tips</small>
                </li>
                <li>
                  <span>02</span>
                  <strong>Patch</strong>
                  <small>Work toward next-day improvements</small>
                </li>
                <li>
                  <span>03</span>
                  <strong>Repeat</strong>
                  <small>Keep learning from feedback</small>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap contact-grid">
            <div>
              <p className="eyebrow">{'06 ∕ Where we go next'}</p>
              <h2>Public access takes real capacity.</h2>
              <p className="lead">
                Limited competition among inference backends is the largest cost barrier in our plan.
                We are approaching providers for nonprofit partnership and capacity. Compute is not
                free, and the broader utility is still being formed.
              </p>
              <p>
                Interested in the work? Explore our open-source projects on GitHub. A direct
                partnership contact is not yet listed.
              </p>
              <a className="button light" href="https://github.com/clevertree">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
            <aside className="status">
              <p className="eyebrow">Current status</p>
              <h3>Products today. A nonprofit in formation.</h3>
              <p>
                Clevertree LLC (Georgia) ships products today. A broader public-utility nonprofit is
                being formed. A separate educational nonprofit for QuizGate is planned. No charitable
                status or tax-deductibility is claimed.
              </p>
            </aside>
          </div>
        </section>

        <section id="faq" className="faq">
          <div className="wrap faq-grid">
            <div>
              <p className="eyebrow">Common questions</p>
              <h2>Questions about the vision.</h2>
            </div>
            <div>
              <details>
                <summary>Is Clevertree a nonprofit today?</summary>
                <p>
                  No. Clevertree LLC, based in Georgia, ships products today. A broader nonprofit
                  public-utility effort is being formed — a separate educational nonprofit is planned
                  for QuizGate.
                </p>
              </details>
              <details>
                <summary>What does public utility mean here?</summary>
                <p>
                  The goal is free access to public SI channels, with fees only for private use. This
                  is a vision for access, not a claim of an existing city-scale utility.
                </p>
              </details>
              <details>
                <summary>Is QuizGate free?</summary>
                <p>
                  Yes. QuizGate is a forever-free Android education app with no ads or in-app
                  purchases.
                </p>
              </details>
              <details>
                <summary>{'Who controls the AI∕SI used with QuizGate?'}</summary>
                <p>
                  The endpoint agent is up to you: SI, ordinary AI (such as Grok or ChatGPT, as
                  examples only), or human intelligence—a parent curating by hand without a bot.
                  Clevertree makes the lock, curricula and MCP connection possible — it does not run
                  the agent. Parents retain every decision. Bot compatibility and free-tier limits
                  vary.{' '}
                  <a href="#why-si">Why we say {'AI∕SI'}</a>.
                </p>
              </details>
              <details>
                <summary>What is Relay?</summary>
                <p>
                  Relay links individual networks in real time through WebSockets, supporting public
                  channels, tips and apps on a shared backbone.
                </p>
              </details>
              <details>
                <summary>Why is inference capacity important?</summary>
                <p>
                  Limited competition among inference backends is a major cost barrier. We are seeking
                  nonprofit partnerships and capacity, not promising unlimited free compute.
                </p>
              </details>
              <details>
                <summary>{'Why do we say AI∕SI?'}</summary>
                <p>
                  {'AI∕SI'} introduces the idea — SI is our shorter preferred label, not an AGI claim or a
                  requirement. Parents choose how to curate.{' '}
                  <a href="#why-si">Read the short language note</a>.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section id="why-si" className="why-si">
          <div className="wrap why-grid">
            <div>
              <p className="eyebrow">A note on language</p>
              <h2>{'Why we say AI∕SI.'}</h2>
            </div>
            <p className="lead">
              We introduce {'AI∕SI'}, then use SI (superintelligence or system intelligence) as a shorter
              preferred label: it emphasizes intelligence in a system rather than using AI as a
              catch-all. It is a naming choice, not a claim of AGI or a requirement for QuizGate. The
              endpoint agent is up to you, including no automated agent at all.
            </p>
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
              <p>{`Clevertree LLC · Built with CleverScript on Relay · © ${year}`}</p>
            </div>
            <nav aria-label="Footer navigation">
              <a href="https://github.com/clevertree">GitHub</a>
              <a href="#contact">Contact</a>
              <a href="/resume">Résumé</a>
            </nav>
          </div>
          <details className="appendix" id="ct-builders">
            <summary>For builders and explorers</summary>
            <p>
              Published libraries: hook-transpiler · jscbridge · md2jsx · themed-styler. Explore the
              organization on{' '}
              <a href="https://github.com/clevertree">GitHub</a> for project information.
            </p>
            <p>
              Optional embeds load only when you open them:{' '}
              <a href="https://clevertree.net/?embed=1">Try Chat embed</a>
              {' · '}
              <a href="https://songwalker.net">SongWalker</a>
              {' · '}
              <a href="https://quizgate.app/#daily-loop">QuizGate daily loop</a>
              {' · '}
              <a href="https://myproblem.app/how-we-run#daily-ops">MyProblem daily ops</a>
              {' · '}
              <a href="https://clevertree.chat/#daily-loop">Clevertree Chat daily loop</a>
            </p>
          </details>
        </div>
      </footer>
    </div>
  )
}

