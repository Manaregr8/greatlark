'use client';

import { useState, useId } from 'react';
import Link from 'next/link';
import { serviceSegments, type ServiceSegment } from '@/lib/data';
import { Reveal } from '@/components/ui/Reveal';
import styles from './Services.module.css';

type SegmentId = ServiceSegment['id'];

function CapitalMarketsIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 16v5" />
      <path d="M16 14v7" />
      <path d="M20 10v11" />
      <path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15" />
      <path d="M4 18v3" />
      <path d="M8 14v7" />
    </svg>
  );
}

function WealthManagementIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <line x1="3" x2="21" y1="22" y2="22" />
      <line x1="6" x2="6" y1="18" y2="11" />
      <line x1="10" x2="10" y1="18" y2="11" />
      <line x1="14" x2="14" y1="18" y2="11" />
      <line x1="18" x2="18" y1="18" y2="11" />
      <polygon points="12 2 20 7 4 7" />
    </svg>
  );
}

function ServiceArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function Services() {
  const [hoveredId, setHoveredId] = useState<SegmentId | null>(null);
  const [focusedId, setFocusedId] = useState<SegmentId | null>(null);
  const baseId = useId();

  const activeId = hoveredId ?? focusedId;

  const handlePointerEnter = (id: SegmentId, pointerType: string) => {
    if (pointerType !== 'mouse') return;
    setHoveredId(id);
  };

  const handlePointerLeave = (id: SegmentId, pointerType: string) => {
    if (pointerType !== 'mouse') return;
    setHoveredId((prev) => (prev === id ? null : prev));
  };

  const handleFocusCapture = (id: SegmentId) => {
    setFocusedId(id);
  };

  const handleBlurCapture = (e: React.FocusEvent<HTMLElement>, id: SegmentId) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setFocusedId((prev) => (prev === id ? null : prev));
    }
  };

  return (
    <section id="services" className={styles.services} aria-labelledby={`${baseId}-heading`}>
      <div className="container">

        {/* Editorial Header */}
        <header className={styles.header}>
          <Reveal variant="up">
            <div className={styles.eyebrowWrap}>
              <span className={styles.eyebrow}>GREATLARK Finserve</span>
              <span className={styles.eyebrowLine} aria-hidden="true" />
            </div>
          </Reveal>

          <Reveal variant="up" delay={90}>
            <h2 id={`${baseId}-heading`} className={styles.heading}>
              Beyond Investing.
              <br />
              Towards <em>Wealth Creation.</em>
            </h2>
          </Reveal>

          <Reveal variant="up" delay={180}>
            <p className={styles.headerBody}>
              A comprehensive financial services platform connecting investors with
              opportunities across financial markets and wealth management.
            </p>
          </Reveal>
        </header>

        {/* Two-Segment Interactive Stage */}
        <Reveal variant="up" delay={240}>
          <div className={styles.segmentsFrame}>
            <div className={styles.segmentsGrid}>
              {serviceSegments.map((segment) => {
                const isActive = activeId === segment.id;
                const isSubdued = activeId !== null && !isActive;
                const titleId = `${baseId}-${segment.id}-title`;

                const segmentClass = [
                  styles.segment,
                  isActive ? styles.segmentActive : '',
                  isSubdued ? styles.segmentSubdued : '',
                ]
                  .filter(Boolean)
                  .join(' ');

                return (
                  <article
                    key={segment.id}
                    className={segmentClass}
                    aria-labelledby={titleId}
                    onPointerEnter={(e) => handlePointerEnter(segment.id, e.pointerType)}
                    onPointerLeave={(e) => handlePointerLeave(segment.id, e.pointerType)}
                    onFocusCapture={() => handleFocusCapture(segment.id)}
                    onBlurCapture={(e) => handleBlurCapture(e, segment.id)}
                  >
                    {/* Segment Division Header */}
                    <div className={styles.segmentHeader}>
                      <div className={styles.segmentTopBar}>
                        <div className={styles.iconVessel}>
                          {segment.id === 'capital-markets' ? (
                            <CapitalMarketsIcon className={styles.segmentIcon} />
                          ) : (
                            <WealthManagementIcon className={styles.segmentIcon} />
                          )}
                        </div>
                        <span className={styles.segmentMeta}>
                          <span className={styles.segmentIndex}>{segment.number}</span>
                          <span className={styles.segmentDivider} aria-hidden="true" />
                          <span className={styles.segmentCount}>4 Offerings</span>
                        </span>
                      </div>

                      <h3 id={titleId} className={styles.segmentTitle}>
                        {segment.title}
                      </h3>

                      <p className={styles.segmentDesc}>{segment.description}</p>
                    </div>

                    {/* Always-Visible Staggered Services List */}
                    <ul className={styles.servicesList} role="list">
                      {segment.services.map((service, index) => (
                        <li
                          key={service.id}
                          className={styles.serviceItem}
                          style={
                            {
                              '--stagger-index': index,
                            } as React.CSSProperties
                          }
                        >
                          <Link href={service.href} className={styles.serviceLink}>
                            <span className={styles.serviceLinkLeft}>
                              <span className={styles.serviceIndex}>
                                {String(index + 1).padStart(2, '0')}
                              </span>
                              <span className={styles.serviceName}>{service.title}</span>
                            </span>
                            <span className={styles.serviceArrowWrap} aria-hidden="true">
                              <ServiceArrowIcon className={styles.serviceArrow} />
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
