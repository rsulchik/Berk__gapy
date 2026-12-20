import { ArrowUpRight, MapPin, Star } from "lucide-react";

import workOne from "@/assets/work-1.jpg";
import workTwo from "@/assets/work-2.jpg";
import workThree from "@/assets/work-3.jpg";
import showroom from "@/assets/showroom-1040.webp";
import { REVIEWS } from "@/data/catalog";
import { STORE } from "@/lib/store-config";
import { useShopLocale } from "@/lib/shop-locale";

const copy = {
  ru: {
    installedKicker: "УСТАНОВЛЕННЫЕ ДВЕРИ / BERK GAPY",
    installedTitle: "Как двери работают в пространстве.",
    installedIntro: "Реальные интерьеры, реальные пропорции и детали, которые видно после монтажа.",
    showroomKicker: "ШОУРУМ / ASHGABAT",
    showroomTitle: "Можно увидеть материал вживую.",
    showroomText: "Приезжайте сравнить полотна, оттенки и фурнитуру при естественном свете. Менеджер поможет собрать решение под ваш проём.",
    showroomAddress: "Ашхабад",
    showroomAddressNote: "Точный адрес уточняйте у менеджера перед визитом.",
    hours: "Ежедневно 07:00–20:00",
    map: "Открыть карту",
    call: "Позвонить шоуруму",
    reviewsKicker: "ОТЗЫВЫ КЛИЕНТОВ",
    reviewsTitle: "Выбор, который остаётся надолго.",
    reviewsIntro: "Опыт клиентов — важная часть хорошего сервиса.",
    installedAlt: "Установленные двери в жилом интерьере",
    showroomAlt: "Шоурум Berk Gapy",
    projectOne: "Дерево и тёплый свет",
    projectTwo: "Входная дверь в интерьере",
    projectThree: "Классические двери в цвете шалфей",
  },
  tk: {
    installedKicker: "GURNALAN GAPYLAR / BERK GAPY",
    installedTitle: "Gapy giňişlikde nähili görünýär.",
    installedIntro: "Hakyky interýerler, proporsiýalar we gurnamadan soň görünýän jikme-jiklikler.",
    showroomKicker: "ŞOUROOM / ASHGABAT",
    showroomTitle: "Materialy janly görüp bilersiňiz.",
    showroomText: "Polotnolary, reňkleri we esbaplary tebigy ýagtylykda deňeşdiriň. Menejer size laýyk çözgüt tapmaga kömek eder.",
    showroomAddress: "Aşgabat",
    showroomAddressNote: "Barmanka takyk salgyny menejerden anyklaň.",
    hours: "Her gün 07:00–20:00",
    map: "Kartany aç",
    call: "Şouro­oma jaň et",
    reviewsKicker: "MÜŞDERI TESWIRLERI",
    reviewsTitle: "Uzak wagt galýan saýlaw.",
    reviewsIntro: "Müşderileriň tejribesi gowy hyzmatyň möhüm bölegidir.",
    installedAlt: "Ýaşaýyş interýerinde gurlan gapylar",
    showroomAlt: "Berk Gapy şouroomy",
    projectOne: "Agaç we ýyly ýagtylyk",
    projectTwo: "Interýerdäki giriş gapysy",
    projectThree: "Reňklenen nusgawy gapylar",
  },
  en: {
    installedKicker: "INSTALLED DOORS / BERK GAPY",
    installedTitle: "Doors in their natural setting.",
    installedIntro: "Real interiors, real proportions and the details that matter after installation.",
    showroomKicker: "SHOWROOM / ASHGABAT",
    showroomTitle: "See the material in person.",
    showroomText: "Compare doors, finishes and hardware in natural light. Our team will help shape a solution for your opening.",
    showroomAddress: "Ashgabat",
    showroomAddressNote: "Please confirm the exact address with the showroom before visiting.",
    hours: "Every day 07:00–20:00",
    map: "Open map",
    call: "Call showroom",
    reviewsKicker: "CLIENT REVIEWS",
    reviewsTitle: "A choice made to last.",
    reviewsIntro: "Client experience is part of good service.",
    installedAlt: "Installed doors in a residential interior",
    showroomAlt: "Berk Gapy showroom",
    projectOne: "Wood and warm light",
    projectTwo: "An entrance door at home",
    projectThree: "Classic doors in sage green",
  },
} as const;

export function BerkProofSections() {
  const { locale, t } = useShopLocale();
  const c = copy[locale];
  const projects = [
    { image: workOne, title: c.projectOne, alt: c.installedAlt },
    { image: workTwo, title: c.projectTwo, alt: c.installedAlt },
    { image: workThree, title: c.projectThree, alt: c.installedAlt },
  ];
  const mapHref = "https://www.google.com/maps/search/?api=1&query=Berk+Gapy+Ashgabat";
  const phoneHref = STORE.phone ? `tel:${STORE.phone.replace(/[^+\d]/g, "")}` : "#berk-location";

  return (
    <div className="berk-proof-sections">
      <section className="berk-installed" id="berk-installed" aria-labelledby="berk-installed-title">
        <div className="shop-wrap">
          <header className="berk-proof-header">
            <div>
              <span className="berk-section-kicker">{c.installedKicker}</span>
              <h2 id="berk-installed-title">{c.installedTitle}</h2>
            </div>
            <p>{c.installedIntro}</p>
          </header>
          <div className="berk-installed-grid">
            {projects.map((project) => (
              <figure className="berk-installed-card" key={project.title}>
                <img src={project.image} alt={project.alt} loading="lazy" decoding="async" />
                <figcaption>{project.title}<ArrowUpRight size={17} aria-hidden="true" /></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="berk-showroom" id="berk-showroom" aria-labelledby="berk-showroom-title">
        <div className="shop-wrap berk-showroom-grid">
          <div className="berk-showroom-media">
            <img src={showroom} alt={c.showroomAlt} loading="lazy" decoding="async" />
            <span>BERK GAPY / SHOWROOM</span>
          </div>
          <div className="berk-showroom-copy">
            <span className="berk-section-kicker">{c.showroomKicker}</span>
            <h2 id="berk-showroom-title">{c.showroomTitle}</h2>
            <p>{c.showroomText}</p>
            <div className="berk-showroom-details">
              <div><MapPin size={18} aria-hidden="true" /><span><strong>{c.showroomAddress}</strong><small>{c.showroomAddressNote}</small></span></div>
              <div><span className="berk-detail-mark">TIME</span><span><strong>{c.hours}</strong><small>{t("Без предварительной записи")}</small></span></div>
            </div>
            <div className="berk-showroom-actions">
              <a className="berk-inline-link" href={mapHref} target="_blank" rel="noreferrer">{c.map}<ArrowUpRight size={17} aria-hidden="true" /></a>
              <a className="berk-showroom-phone" href={phoneHref}>{c.call} <span>{STORE.phone ?? ""}</span></a>
            </div>
          </div>
        </div>
      </section>

      <section className="berk-reviews" id="berk-reviews" aria-labelledby="berk-reviews-title">
        <div className="shop-wrap">
          <header className="berk-proof-header berk-reviews-header">
            <div>
              <span className="berk-section-kicker">{c.reviewsKicker}</span>
              <h2 id="berk-reviews-title">{c.reviewsTitle}</h2>
            </div>
            <p>{c.reviewsIntro}</p>
          </header>
          <div className="berk-reviews-grid">
            {REVIEWS.slice(0, 3).map((review) => (
              <article className="berk-review-card" key={review.name + review.date}>
                <div className="berk-review-stars" aria-label={`${review.rating} / 5`}>
                  {Array.from({ length: review.rating }, (_, index) => <Star key={index} size={14} fill="currentColor" aria-hidden="true" />)}
                </div>
                <p>“{review.text}”</p>
                <footer><strong>{review.name}</strong><span>{review.city} · {review.product}</span></footer>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
