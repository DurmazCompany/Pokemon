import Link from "next/link";
import { mockCategories } from "../../data/mock";
import styles from "./Footer.module.css";

export default function Footer() {
  const infoLinks = [
    { name: "Hakkımızda", href: "#hakkimizda" },
    { name: "Gizlilik Politikası", href: "#gizlilik" },
    { name: "İade Koşulları", href: "#iade" },
    { name: "Sıkça Sorulan Sorular", href: "#sss" },
    { name: "İletişim", href: "#iletisim" },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Kolon 1 — Marka */}
          <div className={styles.col}>
            <Link href="/" className={styles.logo}>
              <div className={styles.logoBox}></div>
              <span className={styles.logoText}>TCG STORE</span>
            </Link>
            <p className={styles.description}>
              Türkiye&apos;nin en güvenilir TCG kartı mağazası.
            </p>
            <div className={styles.socials}>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialTextLink}>
                Instagram
              </a>
              <span style={{ color: "#444" }}>|</span>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.socialTextLink}>
                Twitter
              </a>
              <span style={{ color: "#444" }}>|</span>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className={styles.socialTextLink}>
                YouTube
              </a>
            </div>
          </div>

          {/* Kolon 2 — Kategoriler */}
          <div className={styles.col}>
            <h4 className={styles.title}>KATEGORİLER</h4>
            <ul className={styles.list}>
              {mockCategories.map((cat) => (
                <li key={cat.id}>
                  <Link href={`/kategori/${cat.slug}`} className={styles.link}>
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolon 3 — Bilgi */}
          <div className={styles.col}>
            <h4 className={styles.titleWhite}>BİLGİ</h4>
            <ul className={styles.list}>
              {infoLinks.map((info) => (
                <li key={info.name}>
                  <Link href={info.href} className={styles.link}>
                    {info.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolon 4 — İletişim */}
          <div className={styles.col}>
            <h4 className={styles.titleWhite}>İLETİŞİM</h4>
            <div className={styles.contactText}>
              <span>📍 İstanbul, Türkiye</span>
              <span>📞 0850 XXX XX XX</span>
              <span>📧 info@tcgstore.com</span>
            </div>
            <a
              href="https://wa.me/905555555555"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.whatsappBtn}
            >
              WhatsApp İletişim
            </a>
          </div>
        </div>

        {/* Alt Bar */}
        <div className={styles.bottomBar}>
          <span>&copy; 2025 TCG Store. Tüm hakları saklıdır.</span>
          <span className={styles.paymentIcons}>
            VISA • MASTERCARD • TROY • KAPIDA ÖDEME
          </span>
        </div>
      </div>
    </footer>
  );
}
