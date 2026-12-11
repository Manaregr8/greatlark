'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import styles from './About.module.css';

export function AboutVideo() {
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;

    const triggerVideoLoad = () => {
      setShouldLoadVideo(true);
    };

    if (document.readyState === 'complete') {
      triggerVideoLoad();
      return;
    }

    window.addEventListener('load', triggerVideoLoad, { once: true });
    return () => {
      window.removeEventListener('load', triggerVideoLoad);
    };
  }, []);

  useEffect(() => {
    if (!shouldLoadVideo || !videoRef.current) return;
    const video = videoRef.current;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Autoplay blocked fallback: poster thumbnail remains visible cleanly
      });
    }
  }, [shouldLoadVideo]);

  return (
    <>
      <Image
        src="/images/about-video-poster.jpg"
        alt="Greatlark wealth management advisory"
        fill
        priority
        className={styles.photo}
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
      {shouldLoadVideo && (
        <video
          ref={videoRef}
          src="/8348727-uhd_2160_3840_25fps.mp4"
          poster="/images/about-video-poster.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-label="Greatlark wealth management advisory video"
          onPlaying={() => setVideoPlaying(true)}
          className={`${styles.videoLayer} ${videoPlaying ? styles.videoLayerReady : ''}`}
        />
      )}
    </>
  );
}
