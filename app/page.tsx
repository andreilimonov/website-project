"use client";

import Link from "next/link";
import { UiIcon } from "./components/ui-icon";
import { LanguageSwitcher } from "./components/language-switcher";
import { useLocale } from "./locale";

const coffees = [
  { name: "Guatemala Antigua", slug: "guatemala-antigua", image: "/figma/guatemala.png" },
  { name: "Ethiopia Djimmah", slug: "ethiopia-djimmah", image: "/figma/ethiopia.png" },
  { name: "Brazil Santos", slug: "brazil-santos", image: "/figma/brazil.png" },
  { name: "Colombia Excelso", slug: "colombia-excelso", image: "/figma/colombia-excelso.svg" },
];

function Brand() {
  return <span className="brand-mark" aria-label="Ferragosto Caffè">
    <img className="brand-beans" src="/figma/logo-part-2.svg" alt="" />
    <img className="brand-name" src="/figma/logo-part-3.svg" alt="" />
    <img className="brand-caffe" src="/figma/logo-part-1.svg" alt="" />
  </span>;
}

export default function Home() {
  const { t } = useLocale();
  return <main>
    <header className="home-header">
      <div className="home-header-inner">
        <div className="home-left-actions">
          <Link className="burger-link" href="/menu" aria-label={t("Otwórz menu")}>
            <span className="burger-mark"><span /><span /><span /></span><span>{t("Menu")}</span>
          </Link>
          <LanguageSwitcher />
        </div>
        <Brand />
        <div className="header-actions">
          <Link className="header-icon-link" href="/koszyk"><UiIcon name="basket" /><span>{t("Koszyk")}</span></Link>
          <Link className="header-icon-link account" href="/konto"><UiIcon name="account" /><span>{t("Moje konto")}</span></Link>
        </div>
      </div>
    </header>

    <section className="home-hero site-width" id="kawa">
      <h1 className="home-section-title display">{t("KAWA")}</h1>
      <div className="product-grid">
        {coffees.map((coffee) => <Link className={"product-card" + (coffee.slug === "colombia-excelso" ? " product-card-colombia" : "")} key={coffee.slug} href={"/kawa/" + coffee.slug} aria-label={coffee.name}>
          <img src={coffee.image} alt={coffee.name} />
          {coffee.slug === "colombia-excelso" && <span className="product-card-label" aria-hidden="true">COLOMBIA<br />EXCELSO</span>}
        </Link>)}
      </div>
    </section>

    <section className="about-section site-width" id="o-nas">
      <h2 className="about-title display">{t("O NAS")}</h2>
      <p className="about-copy about-intro">{t("Jesteśmy ojcem i synem, którzy zaczynali w parkach Warszawy, parząc kawę w naszych mobilnych kawiarniach na rowerze i obserwując, jak jedna filiżanka potrafi odmienić czyjś dzień. Z czasem poczuliśmy, że chcemy nie tylko przygotowywać kawę, ale też kształtować jej charakter.")}</p>
      <p className="about-copy about-copy-middle">{t("Pracujemy wyłącznie z ziarnem klasy speciality — takim, które naturalnie niesie w sobie słodycz, czystość i głębię. Podczas wypalania staramy się wydobyć pełne bogactwo smaku: intensywność, niuanse i tę iskrę, do której ludzie chętnie wracają.")}</p>
      <p className="about-copy about-copy-last">{t("Nasza kawa to energia miasta, rodzinne zaangażowanie i pragnienie, by smak był naprawdę żywy.")}</p>
    </section>

    <section className="contact-section site-width" id="kontakt">
      <h2 className="home-section-title display contact-title">{t("KONTAKT")}</h2>
      <p className="contact-row">{t("Numer telefonu: ")}<a href="tel:+48575263312">+48 575 263 312</a></p>
      <p className="contact-row">Email: <a href="mailto:ferragostocaffe@gmail.com">ferragostocaffe@gmail.com</a></p>
      <div className="social-links">
        <a className="social-link" href="https://www.instagram.com/ferragostocaffe/" target="_blank" rel="noreferrer"><span className="social-symbol">◎</span>instagram</a>
        <a className="social-link" href="https://www.facebook.com/profile.php?id=61576426252732" target="_blank" rel="noreferrer"><span className="social-symbol facebook">f</span>facebook</a>
      </div>
    </section>
  </main>;
}
