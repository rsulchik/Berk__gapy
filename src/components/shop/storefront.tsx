import { useEffect, useRef, useState, type ReactNode } from "react";
import { Grid2X2, Heart, Home, Menu, Search, Scale, ShoppingBag, Sparkles, UserRound, X, ArrowUpRight } from "lucide-react";
import { Toaster } from "sonner";

import { useShopLocale } from "@/lib/shop-locale";
import { useShop } from "@/lib/shop-store";
import { STORE } from "@/lib/store-config";
import type { Product } from "@/data/catalog";
import { LanguagePicker } from "./language-picker";
import { CinematicHero } from "./cinematic-hero";
import { FeaturedDoors } from "./featured-doors";
import { DoorFinder } from "./door-finder";
import { BerkServices } from "./berk-services";
import { BrandStory } from "./brand-story";
import { BerkProofSections } from "./berk-proof-sections";
import { ProductDetails, ShopPanel, type Panel } from "./shop-dialogs";

const words = {
  ru: {
    catalog: "Каталог", collections: "Коллекции", finder: "Подобрать дверь",
    services: "Услуги", about: "Философия", contact: "Связаться",
    estimate: "Получить расчёт",
    menu: "Меню", close: "Закрыть меню",
    home: "Главная", profile: "Профиль", selection: "Подбор",
    searchPlaceholder: "Поиск по товарам и брендам",
    note: "Двери и фурнитура для вашего пространства.",
  },
  tk: {
    catalog: "Katalog", collections: "Toplumlar", finder: "Gapy saýlamak",
    services: "Hyzmatlar", about: "Biziň pikirimiz", contact: "Habarlaşmak",
    estimate: "Hasaplama almak",
    menu: "Menýu", close: "Menýuny ýap",
    home: "Baş sahypa", profile: "Profil", selection: "Saýlaw",
    searchPlaceholder: "Harytlary we markalary gözlemek",
    note: "Giňişligiňiz üçin gapylar we esbaplar.",
  },
  en: {
    catalog: "Catalog", collections: "Collections", finder: "Find a door",
    services: "Services", about: "Our approach", contact: "Contact",
    estimate: "Get an estimate",
    menu: "Menu", close: "Close menu",
    home: "Home", profile: "Profile", selection: "Find",
    searchPlaceholder: "Search products and brands",
    note: "Doors and hardware for your space.",
  },
} as const;

function Brand() {
  const { t } = useShopLocale();
  return (
    <a href="/" className="shop-brand" aria-label={t("На главную") + " — Berk Gapy"}>
      <span className="berk-wordmark">
        BERK GAPY
        <small>ARCHITECTURAL DOORS</small>
      </span>
    </a>
  );
}

export function Storefront({
  catalog,
}: {
  catalog?: (openProduct: (product: Product) => void) => ReactNode;
}) {
  const { cartCount, favorites, compare } = useShop();
  const { locale, t } = useShopLocale();
  const c = words[locale];
  const contactHref = STORE.phone
    ? `tel:${STORE.phone.replace(/[^+\d]/g, "")}`
    : "/doors#door-search";
  const [panel, setPanel] = useState<Panel | null>(null);
  const [product, setProduct] = useState<Product | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileHeaderHidden, setMobileHeaderHidden] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const lastScrollY = useRef(0);
  const previousFocus = useRef<HTMLElement | null>(null);
  const switchingDialog = useRef(false);

  const navLinks = [
    { href: "/doors", label: c.catalog },
    { href: catalog ? "/#berk-collections" : "#berk-collections", label: c.collections },
    { href: catalog ? "/#berk-finder" : "#berk-finder", label: c.finder },
    { href: catalog ? "/#services" : "#services", label: c.services },
    { href: catalog ? "/#berk-story" : "#berk-story", label: c.about },
  ];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 760px)");
    lastScrollY.current = window.scrollY;

    function onScroll() {
      if (!media.matches || menuOpen) {
        setMobileHeaderHidden(false);
        lastScrollY.current = window.scrollY;
        return;
      }

      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;
      if (Math.abs(delta) < 6) return;

      setMobileHeaderHidden(currentY > 12 && delta > 0);
      lastScrollY.current = currentY;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (window.location.hash !== "#cart") return;
    setPanel("cart");
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}`,
    );
  }, []);

  function openProduct(value: Product) {
    switchingDialog.current = panel !== null;
    if (!panel) previousFocus.current = document.activeElement as HTMLElement;
    setPanel(null);
    setProduct(value);
  }

  function openPanel(value: Panel) {
    switchingDialog.current = false;
    previousFocus.current = document.activeElement as HTMLElement;
    setMenuOpen(false);
    setPanel(value);
  }

  function restoreFocus(event: Event) {
    event.preventDefault();
    if (previousFocus.current?.isConnected) previousFocus.current.focus();
    else mainRef.current?.focus();
  }

  return (
    <div className={catalog ? "shop shop--architectural" : "shop shop--architectural shop--home"} id="top">
      <a className="shop-skip" href="#storefront-main">{t("Перейти к содержимому")}</a>
      <header
        className={`shop-header${mobileHeaderHidden ? " shop-header--mobile-hidden" : ""}`}
        ref={headerRef}
      >
        <div className="berk-mobile-header" aria-label={t("Мобильная навигация")}>
          <button
            type="button"
            className="berk-mobile-header-button"
            aria-label={menuOpen ? c.close : c.menu}
            aria-expanded={menuOpen}
            aria-controls="berk-mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={27} strokeWidth={1.8} aria-hidden="true" /> : <Menu size={27} strokeWidth={1.8} aria-hidden="true" />}
          </button>
          <a href="/" className="berk-mobile-brand" aria-label={t("На главную") + " — Berk Gapy"}>
            BERK GAPY
          </a>
          <button
            type="button"
            className="berk-mobile-header-button"
            aria-label={t("Избранное")}
            onClick={() => openPanel("favorites")}
          >
            <Heart size={29} strokeWidth={1.55} aria-hidden="true" />
            {favorites.length > 0 && <span className="berk-mobile-count">{favorites.length}</span>}
          </button>
        </div>
        <div className="shop-wrap shop-header-row">
          <Brand />
          <nav
            className={menuOpen ? "shop-nav shop-nav--open" : "shop-nav"}
            id="berk-primary-navigation"
            aria-label={t("Основное меню")}
          >
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            {menuOpen && (
              <div className="berk-mobile-tools">
                <button type="button" onClick={() => openPanel("favorites")}>
                  <Heart size={19} aria-hidden="true" /> {t("Избранное")} {favorites.length || ""}
                </button>
                <button type="button" onClick={() => openPanel("compare")}>
                  <Scale size={19} aria-hidden="true" /> {t("Сравнение")} {compare.length || ""}
                </button>
                <a href="/login" onClick={() => setMenuOpen(false)}>
                  <UserRound size={19} aria-hidden="true" /> {t("Аккаунт")}
                </a>
                <a href="/doors#door-search" onClick={() => setMenuOpen(false)}>
                  <Search size={19} aria-hidden="true" /> {t("Поиск по каталогу")}
                </a>
                <a href={contactHref} onClick={() => setMenuOpen(false)}>
                  <ArrowUpRight size={19} aria-hidden="true" /> {c.estimate}
                </a>
              </div>
            )}
          </nav>
          <div className="shop-header-actions">
            <LanguagePicker />
            <a className="berk-header-cta" href={contactHref}>
              {c.estimate}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a className="shop-icon berk-search-icon" href="/doors#door-search" aria-label={t("Поиск по каталогу")}>
              <Search size={20} strokeWidth={1.65} aria-hidden="true" />
            </a>
            <button type="button" className="shop-icon berk-utility-icon" aria-label={t("Избранное")} onClick={() => openPanel("favorites")}>
              <Heart size={20} strokeWidth={1.65} aria-hidden="true" />
              {favorites.length > 0 && <span className="shop-count">{favorites.length}</span>}
            </button>
            <button type="button" className="shop-icon berk-utility-icon" aria-label={t("Сравнение")} onClick={() => openPanel("compare")}>
              <Scale size={20} strokeWidth={1.65} aria-hidden="true" />
              {compare.length > 0 && <span className="shop-count">{compare.length}</span>}
            </button>
            <button type="button" className="shop-icon shop-header-cart" aria-label={t("Корзина")} onClick={() => openPanel("cart")}>
              <ShoppingBag size={20} strokeWidth={1.65} aria-hidden="true" />
              {cartCount > 0 && <span className="shop-count">{cartCount}</span>}
            </button>
            <button
              type="button"
              className="shop-icon berk-nav-toggle"
              aria-label={menuOpen ? c.close : c.menu}
              aria-expanded={menuOpen}
              aria-controls="berk-primary-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={23} strokeWidth={1.6} aria-hidden="true" /> : <Menu size={23} strokeWidth={1.6} aria-hidden="true" />}
            </button>
          </div>
        </div>
        <nav
          className={menuOpen ? "berk-mobile-menu berk-mobile-menu--open" : "berk-mobile-menu"}
          id="berk-mobile-navigation"
          aria-label={t("Основное меню")}
        >
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
          <a href="/login" onClick={() => setMenuOpen(false)}>
            <UserRound size={18} aria-hidden="true" /> {c.profile}
          </a>
        </nav>
        <div className="berk-mobile-search">
          <a href="/doors#door-search" aria-label={t("Поиск по каталогу")}>
            <Search size={25} strokeWidth={1.8} aria-hidden="true" />
            <span>{c.searchPlaceholder}</span>
          </a>
        </div>
      </header>
      <main id="storefront-main" ref={mainRef} tabIndex={-1}>
        {catalog ? catalog(openProduct) : (
          <>
            <CinematicHero />
            <FeaturedDoors />
            <BerkProofSections />
            <DoorFinder />
            <BerkServices />
            <BrandStory />
          </>
        )}
      </main>
      <nav className="berk-mobile-bottom-nav" aria-label={t("Мобильная навигация")}>
        <button type="button" onClick={() => openPanel("cart")} aria-label={t("Корзина")}>
          <ShoppingBag size={25} strokeWidth={1.7} aria-hidden="true" />
          <span>{t("Корзина")}</span>
        </button>
        <a href="/login" aria-label={c.profile}>
          <UserRound size={25} strokeWidth={1.7} aria-hidden="true" />
          <span>{c.profile}</span>
        </a>
        <a className={!catalog ? "is-active" : ""} href="/" aria-label={c.home}>
          <Home size={29} strokeWidth={1.75} aria-hidden="true" />
          <span>{c.home}</span>
        </a>
        <a className={catalog ? "is-active" : ""} href="/doors" aria-label={c.catalog}>
          <Grid2X2 size={25} strokeWidth={1.7} aria-hidden="true" />
          <span>{c.catalog}</span>
        </a>
        <a href={catalog ? "/#berk-finder" : "#berk-finder"} aria-label={c.selection}>
          <Sparkles size={26} strokeWidth={1.7} aria-hidden="true" />
          <span>{c.selection}</span>
        </a>
      </nav>
      <footer className="shop-footer" id="berk-footer">
        <div className="shop-wrap berk-footer-grid">
          <div className="berk-footer-lead">
            <Brand />
            <p>{c.note}</p>
            <span>ASHGABAT / BERK GAPY</span>
          </div>
          <div className="berk-footer-links">
            <strong>{c.catalog}</strong>
            <a href="/doors">{c.catalog} <ArrowUpRight size={14} aria-hidden="true" /></a>
            <a href="/#berk-collections">{c.collections}</a>
            <a href="/#berk-finder">{c.finder}</a>
          </div>
          <div className="berk-footer-links">
            <strong>{c.services}</strong>
            <a href="/#services">{c.services}</a>
            <a href="/#berk-story">{c.about}</a>
          </div>
          <address className="shop-contact berk-footer-contact">
            <strong>{c.contact}</strong>
            <span>{t("Ашхабад")}</span>
            {STORE.hours && <span>{t(STORE.hours)}</span>}
            {STORE.phone && <a href={"tel:" + STORE.phone.replace(/[^+\d]/g, "")}>{STORE.phone}</a>}
          </address>
        </div>
        <div className="shop-wrap berk-footer-bottom">
          <span>© {new Date().getFullYear()} BERK GAPY</span>
          <span>ARCHITECTURAL MINIMALISM</span>
        </div>
      </footer>
      <ShopPanel
        panel={panel}
        onClose={() => setPanel(null)}
        onProduct={openProduct}
        onCloseAutoFocus={(event) => {
          if (switchingDialog.current) event.preventDefault();
          else restoreFocus(event);
        }}
      />
      <ProductDetails key={product?.id} product={product} onClose={() => setProduct(null)} onCloseAutoFocus={restoreFocus} />
      <Toaster position="bottom-center" closeButton containerAriaLabel={t("Уведомления")} toastOptions={{ closeButtonAriaLabel: t("Закрыть") }} />
    </div>
  );
}
