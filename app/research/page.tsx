import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/ui/Reveal';
import { ContactTrigger } from '@/components/ui/ContactTrigger';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Research — Coming Soon | Greatlark',
  description:
    'Greatlark Research is arriving soon — institutional equity research, sectoral notes, and market intelligence.',
};

export default function ResearchComingSoonPage() {
  return (
    <section className={styles.section} aria-labelledby="research-heading">
      <div className="container">
        <div className={styles.panel}>
          <Reveal variant="up">
            <div className={styles.eyebrowWrap}>
              <span className={styles.badge}>Coming Soon</span>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <span className={styles.eyebrow}>Greatlark Research</span>
            </div>
          </Reveal>

          <Reveal variant="up" delay={100}>
            <h1 id="research-heading" className={styles.heading}>
              Institutional Intelligence.
              <br />
              Arriving <em>Soon.</em>
            </h1>
          </Reveal>

          <Reveal variant="up" delay={180}>
            <p className={styles.body}>
              Our dedicated equity research portal, macroeconomic commentary, and
              conviction coverage are currently in preparation. Explore our investment
              insights in the meantime or speak directly with an advisor.
            </p>
          </Reveal>

          <Reveal variant="up" delay={260}>
            <div className={styles.actions}>
              <ContactTrigger label="Talk to an Advisor" variant="forest" />
              <Link href="/resources" className={styles.secondaryBtn}>
                Explore Resources
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </Reveal>

          <Reveal variant="fade" delay={340}>
            <div className={styles.pillars}>
              <div className={styles.pillar}>
                <span className={styles.pillarNum}>01</span>
                <h2 className={styles.pillarTitle}>Equity Coverage</h2>
                <p className={styles.pillarDesc}>
                  Bottom-up fundamental analysis across listed market leaders.
                </p>
              </div>
              <div className={styles.pillar}>
                <span className={styles.pillarNum}>02</span>
                <h2 className={styles.pillarTitle}>Fixed Income &amp; Yield</h2>
                <p className={styles.pillarDesc}>
                  Credit screening, sovereign rates, and duration perspectives.
                </p>
              </div>
              <div className={styles.pillar}>
                <span className={styles.pillarNum}>03</span>
                <h2 className={styles.pillarTitle}>Macro Briefings</h2>
                <p className={styles.pillarDesc}>
                  Quarterly allocation notes built around long-term cycles.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
