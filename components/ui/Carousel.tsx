"use client";

import { useRef } from "react";
import styles from "./Carousel.module.css";

interface CarouselProps {
  children: React.ReactNode;
}

export default function Carousel({ children }: CarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const scroll = (offset: number) => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <div className={styles.carouselWrapper}>
      <button
        type="button"
        onClick={() => scroll(-400)}
        className={`${styles.carouselBtn} ${styles.carouselBtnLeft}`}
        aria-label="Sola Kaydır"
      >
        &lsaquo;
      </button>

      <div ref={containerRef} className={styles.carouselContainer}>
        {children}
      </div>

      <button
        type="button"
        onClick={() => scroll(400)}
        className={`${styles.carouselBtn} ${styles.carouselBtnRight}`}
        aria-label="Sağa Kaydır"
      >
        &rsaquo;
      </button>
    </div>
  );
}
