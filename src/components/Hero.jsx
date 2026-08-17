import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { personal } = portfolioData;

  const techAreas = [
    'AI / ML', 'Android', 'Kotlin', 'Python', 'IoT', 'Firebase', 'Data Analytics', 'GitHub'
  ];

  /*
   * STAGE: 760 × 530 px (hero-portrait-stage)
   *
   * 3D CONTINUOUS WRAPPING ARCHITECTURE (Seewood Reference Two-Pass Flow):
   *   z-0: portrait-backdrop (soft diffuse atmospheric pale blue glow)
   *   z-1: portrait-svg-thread layer-back (thread segments passing BEHIND the body)
   *   z-2: portrait-wrap (myphoto.png with natural lifted grayscale & subtle film grain)
   *   z-4: portrait-svg-thread layer-front (thread segments passing IN FRONT of chest/suit)
   *   z-6: hero-badge (EXACTLY ONE rotating badge at upper-right)
   *   z-5: social-rail (left side links)
   *
   * ALTERNATING FRONT / BEHIND DEPTH FLOW:
   *   1. [Front Pass 1]: Badge (593, 126) -> upper loop -> sweeps IN FRONT of upper chest -> enters behind left arm at (168, 332)
   *   2. [Back Pass 2]: (168, 332) -> curves around left sleeve -> passes BEHIND the body -> emerges at right waist at (588, 402)
   *   3. [Front Pass 3]: (588, 402) -> sweeps IN FRONT of lower torso -> smooth lower-left ribbon loop -> rounded tip (154, 498)
   */

  return (
    <section id="home" className="hero-section relative z-10 px-4 md:px-10 pt-2 pb-0 overflow-visible">
      <div className="hero-wash pink" aria-hidden="true" />
      <div className="hero-wash blue" aria-hidden="true" />
      <div className="hero-wash lav"  aria-hidden="true" />
      <div className="hero-wash peach" aria-hidden="true" />

      <div className="hero-corner-tl" aria-hidden="true" />
      <div className="hero-corner-br" aria-hidden="true" />

      <div className="hero-centered">
        <div className="hero-portrait-stage">

          {/* z-0 — Soft atmospheric pale blue glow behind portrait */}
          <div className="portrait-backdrop" aria-hidden="true" />

          {/*
           * z-1 — BACK THREAD LAYER (Middle transition passing BEHIND the body)
           * 100% full opacity, occluded cleanly by the portrait body in the center
           */}
          <svg
            className="portrait-svg-thread layer-back"
            viewBox="0 0 760 530"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Middle Transition: Left arm boundary (168, 332) -> curves behind body -> right waist (588, 402) */}
            <path
              className="hero-thread-path back-segment"
              d={`
                M 168, 332
                C 142, 342 135, 370 165, 390
                C 255, 412 450, 408 555, 388
                C 580, 384 595, 386 588, 402
              `}
            />
          </svg>

          {/* z-2 — Portrait: myphoto.png with natural editorial grayscale & fine texture */}
          <div className="portrait-wrap">
            <img
              src="/assets/myphoto.png"
              alt="Manish Chandra Raturi — AI &amp; ML Engineering Student"
              className="portrait-img-blend"
            />
          </div>

          {/*
           * z-4 — FRONT THREAD LAYER (Passes IN FRONT of upper chest and lower torso)
           * Seewood-style alternating front/behind wrapping with smooth Bézier curvature
           */}
          <svg
            className="portrait-svg-thread layer-front"
            viewBox="0 0 760 530"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Pass 1 (Upper Chest - IN FRONT): Badge (593, 126) -> upper loop -> sweeps across FRONT of upper chest -> left arm (168, 332) */}
            <path
              className="hero-thread-path"
              d={`
                M 593, 126
                C 560, 148 535, 178 545, 205
                C 555, 230 592, 232 620, 212
                C 644, 192 640, 160 615, 148
                C 590, 136 560, 165 555, 198
                C 548, 245 595, 275 628, 298
                C 645, 310 615, 320 545, 322
                C 440, 325 310, 318 220, 322
                C 195, 323 178, 326 168, 332
              `}
            />

            {/* Pass 2 (Lower Torso - IN FRONT): Right waist (588, 402) -> sweeps across FRONT of lower chest -> smooth flowing loop matching guide */}
            <path
              className="hero-thread-path"
              d={`
                M 588, 402
                C 575, 420 535, 435 440, 442
                C 320, 450 220, 442 168, 432
                C 142, 427 115, 428 102, 445
                C 88, 465 98, 492 124, 496
                C 148, 500 155, 475 142, 458
                C 130, 444 112, 460 105, 488
              `}
            />
          </svg>

          {/*
           * z-6 — EXACTLY ONE rotating badge
           * Positioned at upper-right (top:4%, right:6%, 136×136px).
           * ONLY .hero-badge-ring SVG rotates. Inner ring + dot are static.
           * Continuous blue thread connects directly to this badge.
           */}
          <div className="hero-badge" aria-hidden="true">
            <svg
              className="hero-badge-ring"
              viewBox="0 0 148 148"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <path
                  id="heroBadgePath"
                  d="M 74,74 m -56,0 a 56,56 0 1,1 112,0 a 56,56 0 1,1 -112,0"
                />
              </defs>
              <circle cx="74" cy="74" r="65" fill="var(--paper)" opacity="0.90" />
              <text className="hero-badge-text">
                <textPath href="#heroBadgePath" startOffset="0%">
                  BUILD • LEARN • CREATE • REPEAT •{' '}
                </textPath>
              </text>
            </svg>
            <div className="hero-badge-inner-ring" />
            <div className="hero-badge-dot" />
          </div>

          {/* Social Rail — LEFT */}
          <div className="social-rail" aria-label="Social links">
            <a href={personal.github} target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="GitHub Profile">
              <Github className="w-4 h-4" />
            </a>
            <div className="social-line" aria-hidden="true" />
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="LinkedIn Profile">
              <Linkedin className="w-4 h-4" />
            </a>
            <div className="social-line" aria-hidden="true" />
            <a href={`mailto:${personal.email}`} className="social-btn" aria-label="Send Email">
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="hero-centered-text">
          <h1 className="hero-name">Manish Chandra <span className="hero-name-accent">Raturi</span></h1>

          <div className="hero-eyebrow">
            <span className="hero-eyebrow-line" />
            <span>CMR Institute of Technology, Bengaluru</span>
            <span className="hero-eyebrow-line" />
          </div>

          <p className="hero-role">
            AI &amp; ML Engineering <span className="hero-sep">//</span> Student Developer
          </p>
        </div>
      </div>

      <div className="tech-strip">
        <div className="tech-strip-label">Focus Areas</div>
        <div className="tech-strip-items">
          {techAreas.map((area, idx) => (
            <React.Fragment key={area}>
              <span className="tech-name">{area}</span>
              {idx < techAreas.length - 1 && <span className="tech-dot" aria-hidden="true" />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
