import Link from 'next/link';
import { Reveal } from '@/components/ui/Reveal';
import { AboutVideo } from '@/components/sections/AboutVideo';
import styles from './About.module.css';

export function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={`container ${styles.inner}`}>

        {/* ── Left: Text Column ─────────────────────────── */}
        <div className={styles.textCol}>

          {/* Eyebrow */}
          <Reveal variant="up">
            <div className={styles.eyebrowWrap}>
              <span className={styles.eyebrow}>Who We Are</span>
              <span className={styles.eyebrowLine} aria-hidden="true" />
            </div>
          </Reveal>

          {/* Heading */}
          <Reveal variant="up" delay={100}>
            <h2 className={styles.heading}>
              We Provide Personalised{' '}
              <em>Wealth Management &amp;</em>{' '}
              Investment Advisory Services
            </h2>
          </Reveal>

          {/* Body */}
          <Reveal variant="up" delay={200}>
            <p className={styles.body}>
              Greatlark Finserve is your trusted financial partner committed to helping you
              achieve your financial ambition. Our expert wealth managers provide customized
              strategies to diversify, protect, and grow your investment ensuring a future for you
              and your family.
            </p>
          </Reveal>

          {/* Bottom Bar */}
          <Reveal variant="fade" delay={300}>
            <div className={styles.bottomBar}>
              <p className={styles.bottomLeft}>Wealth for a brighter tomorrow</p>
              <Link href="/#services" className={styles.bottomRight}>
                Our Services
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>
          </Reveal>
        </div>

        {/* ── Right: Image Column ───────────────────────── */}
        <Reveal variant="right" delay={150} className={styles.imageCol}>
          <div className={styles.imageWrapper}>

            {/* Main Video (Poster Thumbnail First -> Loops After Page Load) */}
            <div className={styles.mainPhoto}>
              <AboutVideo />
              <div className={styles.mediaScrim} aria-hidden="true" />

              {/* Values overlay — top-left of photo */}
              <div className={styles.valuesOverlay} aria-hidden="true">
                <div className={styles.valuesInner}>
                  <p>People</p>
                  <p>Discipline</p>
                  <p>Perspective</p>
                  <p>Progress</p>
                  <span className={styles.valuesLine} />
                </div>
              </div>
            </div>

            {/* Accent column — right of photo */}
            <div className={styles.accentCol} aria-hidden="true">
              <div className={styles.accentText}>
                A more considered approach to wealth for a brighter tomorrow
              </div>
              <span className={styles.accentLine} />
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
