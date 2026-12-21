"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/marco-trotta1",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.61 1.21 3.24.92.1-.72.39-1.21.71-1.49-2.47-.28-5.06-1.24-5.06-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.14a10.6 10.6 0 0 1 5.57 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.12 2.96.72.78 1.14 1.77 1.14 2.99 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.02.76 2.06v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/marco-trotta-354030353",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.68H4.98V9.15h2.95v9.53ZM6.46 7.85a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.22 10.83h-2.95v-4.64c0-1.1-.02-2.51-1.53-2.51-1.54 0-1.78 1.2-1.78 2.43v4.72H9.47V9.15h2.83v1.3h.04c.39-.75 1.36-1.53 2.8-1.53 2.99 0 3.54 1.97 3.54 4.53v5.23Z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com/marcotrotta_",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.42L5.56 22H2.43l7.25-8.29L1.8 2h6.41l4.43 6.77L18.9 2Zm-1.1 18h1.73L7.27 3.89H5.42L17.8 20Z" />
      </svg>
    ),
  },
];

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  window.localStorage.setItem("marco-theme", theme);
}

export default function Home() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("marco-theme");
    const nextTheme: Theme = savedTheme === "dark" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
  }, []);

  function toggleTheme() {
    const nextTheme: Theme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    applyTheme(nextTheme);
  }

  return (
    <main className="site-shell">
      <header className="topbar">
        <button
          className="theme-toggle"
          type="button"
          role="switch"
          aria-checked={theme === "dark"}
          aria-label="Dark mode"
          onClick={toggleTheme}
        >
          <span className="toggle-track" aria-hidden="true">
            <span className="toggle-thumb" />
          </span>
          <span className="toggle-label">{theme === "dark" ? "Dark" : "Light"}</span>
        </button>

        <nav className="social-links" aria-label="Social links">
          {socialLinks.map(({ label, href, icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
              {icon}
            </a>
          ))}
        </nav>
      </header>

      <div className="marquee-wrap">
        <section className="marquee" aria-labelledby="site-title">
          <h1 id="site-title" className="marquee-name">
            <span>Marco Trotta</span>
            <span className="signature-wave" aria-hidden="true" />
          </h1>
          <div className="marquee-contact">
            <span className="mail-label">Mail:</span>
            <a href="mailto:marcotrotta909@gmail.com">
              marcotrotta909 [at] gmail [dot] com
            </a>
          </div>
        </section>
      </div>

      <div className="open-sign" role="img" aria-label="Open">
        <svg viewBox="0 0 320 150" aria-hidden="true">
          <defs>
            <ellipse id="open-oval" cx="160" cy="75" rx="137" ry="57" transform="rotate(-5 160 75)" />
            <g id="open-word" transform="translate(55 43) skewX(-10)">
              <path d="M25 0C9 0 2 13 2 32S9 64 25 64S48 51 48 32S41 0 25 0ZM25 11C33 11 36 20 36 32S33 53 25 53S14 44 14 32S17 11 25 11Z" />
              <path d="M60 63V1H83C99 1 106 9 106 22S98 43 83 43H72V63ZM72 12V32H82C90 32 94 29 94 22S90 12 82 12Z" />
              <path className="neon-letter-e" d="M118 1H156V12H130V26H153V37H130V52H157V63H118Z" />
              <path d="M169 63V1H181L205 42V1H216V63H204L180 22V63Z" />
            </g>
          </defs>
          <g className="neon-blue">
            <use href="#open-oval" className="neon-halo" />
            <use href="#open-oval" className="neon-tube" />
            <use href="#open-oval" className="neon-core" />
          </g>
          <g className="neon-red">
            <use href="#open-word" className="neon-halo" />
            <use href="#open-word" className="neon-tube" />
            <use href="#open-word" className="neon-core" />
          </g>
        </svg>
      </div>
      <div className="sections">
        <section className="writing-section" id="about">
          <h2>About me</h2>
          <div className="writing-content">
            <p>
              I am a high school senior from Boise, Idaho and the co-founder of{" "}
              <a href="https://irrigant.xyz/">Irrigant</a>. I’ll be attending Stanford
              next year, where I plan to major in CS + Math.
            </p>
            <p>
              Reinforcement learning is what excites me most about AI research.
              I’m also interested in physics-informed neural networks (PINNs)
              and high-frequency trading (HFT).
            </p>
            <p>
              I’m obsessed with surfing, skiing, alpinism, and rock climbing.
            </p>
          </div>
        </section>

        <div className="section-divider" aria-hidden="true">
          <span className="signature-wave" />
        </div>

        <section className="writing-section" id="built">
          <h2>Things I have built</h2>
          <div className="writing-content">
            <article className="project">
              <h3><em>Helios:</em></h3>
              <p>
                Helios is my company <a href="https://irrigant.xyz/">Irrigant’s</a>{" "}
                flagship software. It is both an agentic agronomist that works with
                growers to manage their farm, and a set of research-stage geospatial
                prediction models for irrigation.
              </p>
            </article>
            <article className="project">
              <h3><em>Avalon RL:</em></h3>
              <p>
                I’m building Avalon so anyone can train an AI agent on any task
                they can reliably grade. So far, I’ve worked with startups to turn
                their workflows into reinforcement learning environments where
                agents can try different approaches and learn from the results.
                Here’s an <a href="https://avalon-rl.vercel.app/">early finding</a>.
              </p>
            </article>
            <article className="project">
              <h3><em>Neural Corrections for Evapotranspiration:</em></h3>
              <p>
                This was <a href="https://arxiv.org/abs/2609.35314">research</a> I did
                with both Irrigant and the University of Idaho. We worked to decide
                when you can trust satellite data for irrigation, and built the model
                for when you can’t. It is one of those super niche projects that
                appeals to maybe 150 people, but I definitely enjoyed it.
              </p>
            </article>
            <article className="project">
              <h3><em>AgriBeef Highline:</em></h3>
              <p>
                This is an early stage machine learning tool for AgriBeef. It helps
                determine optimal prices and market info for buying and selling
                cattle. Here is an early prototype{" "}
                <a href="https://highline-omega.vercel.app/">demo</a>.
              </p>
            </article>
            <article className="project">
              <h3><em>Boise State Research:</em></h3>
              <p>
                At Boise State, I did{" "}
                <a href="https://scholarworks.boisestate.edu/icur/2026/poster_session/239/">
                  applied NLP research
                </a>{" "}
                on how people pitch their projects on Kickstarter and Kiva.
                I classified 15,901 pitches as emotional or informational. Among
                for-profit campaigns, the ones that stuck to the facts had more
                backers on average.
              </p>
            </article>
          </div>
        </section>
      </div>

    </main>
  );
}
