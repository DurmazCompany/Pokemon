import Link from "next/link";
import { mockCategories } from "../../data/mock";
import styles from "./Footer.module.css";

export default function Footer() {
  const infoLinks = [
    { name: "Hakkımızda", href: "#hakkimizda" },
    { name: "Sıkça Sorulan Sorular", href: "#sss" },
    { name: "İade Politikası", href: "#iade" },
    { name: "Gizlilik Sözleşmesi", href: "#gizlilik" },
    { name: "İletişim", href: "#iletisim" },
    { name: "Yönetim Paneli (Admin)", href: "/admin" },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Column 1 - About Us */}
          <div className={styles.col}>
            <Link href="/" className={styles.logo}>
              <span>⚡</span> TCG STORE
            </Link>
            <p className={styles.description}>
              Türkiye&apos;nin TCG tutkunlarının adresi. En popüler kart oyunlarının sıfır kutuları, nadir tekil kartları ve sertifikalı derecelendirilmiş (graded) ürünlerini güvenle satın alın.
            </p>
            <div className={styles.socials}>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Instagram">
                📸
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Twitter">
                🐦
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="YouTube">
                📺
              </a>
            </div>
          </div>

          {/* Column 2 - Categories */}
          <div className={styles.col}>
            <h4 className={styles.title}>Kategoriler</h4>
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

          {/* Column 3 - Information */}
          <div className={styles.col}>
            <h4 className={styles.title}>Bilgi</h4>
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
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <span>&copy; 2025 TCG Store. Tüm hakları saklıdır.</span>
          <span>Powered by Next.js 15</span>
        </div>
      </div>
    </footer>
  );
}
