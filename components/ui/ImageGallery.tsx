"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./ImageGallery.module.css";

interface ImageGalleryProps {
  image: string;
}

export default function ImageGallery({ image }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const fallbackImage = image || "https://placehold.co/400x560/1E1E23/E8C547?text=Görsel+Yok";

  // Demo: Repeat the single image 3 times to showcase thumbnail UI
  const displayImages = [fallbackImage, fallbackImage, fallbackImage];

  return (
    <div className={styles.gallery}>
      {/* Main Image */}
      <div className={styles.mainImageWrapper}>
        <Image
          src={displayImages[activeIndex]}
          alt="Ürün Görseli"
          fill
          sizes="(max-width: 768px) 100vw, 60vw"
          priority
          className={styles.mainImage}
          style={{ objectFit: "cover" }}
        />
      </div>

      {/* Thumbnails Row */}
      <div className={styles.thumbnails}>
        {displayImages.map((img, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`${styles.thumbnailBtn} ${
              activeIndex === idx ? styles.activeThumbnail : ""
            }`}
          >
            <Image
              src={img}
              alt={`Thumbnail ${idx + 1}`}
              fill
              sizes="72px"
              style={{ objectFit: "cover" }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
