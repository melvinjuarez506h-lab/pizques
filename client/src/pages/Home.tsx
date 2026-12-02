import { useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Clock3,
  Globe2,
  Instagram,
  MapPin,
  Menu as MenuIcon,
  Navigation,
  Plane,
  Sparkles,
  Utensils,
  X,
} from "lucide-react";

const heroImage = "/assets/pizque-hero.webp";
const brunchImage = "/assets/pizque-brunch.webp";
const drinkImage = "/assets/pizque-drink.webp";
const ambienceImage = "/assets/pizque-ambience.webp";

type MenuCategory = "favoritos" | "desayunos" | "bebidas";

const menuItems: Record<
  MenuCategory,
  { name: string; detail: string; price: string; tag?: string }[]
> = {
  favoritos: [
    {
      name: "Pizqué de la casa",
      detail: "Sabor local, servido a tu ritmo",
      price: "Favorito",
      tag: "signature",
    },
    {
      name: "Tazón de temporada",
      detail: "Ingredientes frescos · toque salvadoreño",
      price: "Del día",
    },
    {
      name: "Para compartir",
      detail: "Pequeños antojos para el camino",
      price: "Ideal para dos",
    },
  ],
  desayunos: [
    {
      name: "Desayuno de salida",
      detail: "Huevos, aguacate, plátano y tortilla",
      price: "07:00 — 11:00",
      tag: "morning",
    },
    {
      name: "Tostada de aguacate",
      detail: "Pan artesanal, limón y semillas",
      price: "Ligero",
    },
    {
      name: "Café de origen",
      detail: "Tueste local · caliente o frío",
      price: "Siempre",
    },
  ],
  bebidas: [
    {
      name: "Brisa Pizqué",
      detail: "Fruta local, cítrico y hielo claro",
      price: "Refrescante",
      tag: "signature",
    },
    { name: "Cold brew", detail: "Café de origen · 18 horas", price: "Frío" },
    {
      name: "Selección sin alcohol",
      detail: "Mezclas botánicas de temporada",
      price: "Botánico",
    },
  ],
};

const storyCards = [
  {
    number: "01",
    label: "Origen",
    title: "Local, de verdad.",
    copy: "Sabores salvadoreños reinterpretados con una mirada contemporánea.",
    image: brunchImage,
  },
  {
    number: "02",
    label: "Ritual",
    title: "Una pausa que sí vale.",
    copy: "Entre una puerta y la siguiente, encuentra tu momento favorito.",
    image: drinkImage,
  },
  {
    number: "03",
    label: "Destino",
    title: "Viaja con buen sabor.",
    copy: "Una experiencia que se queda contigo, incluso después de despegar.",
    image: ambienceImage,
  },
];

export default function Home() {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategory>("favoritos");
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsMobileOpen(false);
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <a
          className="wordmark"
          href="#inicio"
          onClick={() => scrollTo("inicio")}
          aria-label="Pizqué inicio"
        >
          <span className="wordmark-main">
            PIZQUÉ<span className="wordmark-dot">.</span>
          </span>
          <span className="wordmark-sub">LOCAL TASTE</span>
        </a>

        <nav
          className={`site-nav ${isMobileOpen ? "is-open" : ""}`}
          aria-label="Navegación principal"
        >
          <button onClick={() => scrollTo("experiencia")}>
            La experiencia
          </button>
          <button onClick={() => scrollTo("menu")}>Menú</button>
          <button onClick={() => scrollTo("ubicaciones")}>Ubicaciones</button>
          <button className="mobile-cta" onClick={() => setMenuOpen(true)}>
            Ver el menú <ArrowUpRight size={15} />
          </button>
        </nav>

        <div className="header-actions">
          <button className="language-switch" aria-label="Cambiar idioma">
            <Globe2 size={16} /> <span>ES</span>
            <ChevronDown size={13} />
          </button>
          <button className="header-cta" onClick={() => setMenuOpen(true)}>
            Ver el menú <ArrowUpRight size={15} />
          </button>
          <button
            className="menu-toggle"
            onClick={() => setIsMobileOpen(current => !current)}
            aria-label={isMobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isMobileOpen}
          >
            {isMobileOpen ? <X size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section" id="inicio">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" /> Aeropuerto Internacional de El
              Salvador <span className="eyebrow-dot" />
            </div>
            <h1>
              Sabores que hacen <em>especial</em> tu viaje.
            </h1>
            <p className="hero-lede">
              Comida deliciosa con esencia local. Una pausa para disfrutar antes
              de despegar, justo donde comienza tu próximo destino.
            </p>
            <div className="hero-actions">
              <button
                className="button button-primary"
                onClick={() => scrollTo("menu")}
              >
                Descubre el menú <ArrowUpRight size={17} />
              </button>
              <button
                className="text-link"
                onClick={() => scrollTo("ubicaciones")}
              >
                Encuéntranos <ArrowDownRight size={17} />
              </button>
            </div>
            <div className="hero-meta">
              <span>Puerta 10</span>
              <i /> <span>Puerta 16</span>
              <i /> <span>Todos los días</span>
            </div>
          </div>
          <div className="hero-visual">
            <img
              src={heroImage}
              alt="Plato de inspiración local servido en Pizqué"
            />
            <div className="hero-visual-shade" />
            <div className="hero-stamp">
              <span>SV</span>
              <span className="stamp-arrow">↗</span>
              <span>
                LOCAL
                <br />
                TASTE
              </span>
            </div>
            <div className="hero-visual-caption">
              <span>01 / 04</span>
              <span>El sabor también viaja</span>
            </div>
          </div>
          <div className="hero-side-note">
            <span>DESCUBRE</span>
            <ArrowDownRight size={16} />
          </div>
        </section>

        <section className="manifesto-section section-pad" id="experiencia">
          <div className="section-index">
            01 <span>/</span> 04
          </div>
          <div className="manifesto-heading">
            <span className="eyebrow">Pizqué, en una frase</span>
            <h2>
              Un pedacito de
              <br />
              <em>El Salvador</em>
              <br />
              en tu camino.
            </h2>
          </div>
          <div className="manifesto-copy">
            <p className="large-copy">
              Porque viajar también es descubrir. En Pizqué celebramos los
              ingredientes locales, las recetas que cuentan historias y esos
              minutos que convierten una espera en un recuerdo.
            </p>
            <div className="manifesto-rule" />
            <p className="small-copy">
              A place for local taste, wherever you’re going.
            </p>
          </div>
        </section>

        <section className="story-section section-pad">
          <div className="section-topline">
            <span className="eyebrow">La experiencia Pizqué</span>
            <span className="section-topline-note">Sabores con destino</span>
          </div>
          <div className="story-grid">
            {storyCards.map(story => (
              <article className="story-card" key={story.number}>
                <div className="story-image">
                  <img src={story.image} alt={story.title} />
                  <span className="story-number">{story.number}</span>
                </div>
                <div className="story-content">
                  <span className="eyebrow muted">{story.label}</span>
                  <h3>{story.title}</h3>
                  <p>{story.copy}</p>
                  <ArrowUpRight className="story-arrow" size={20} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="menu-section section-pad" id="menu">
          <div className="section-index">
            02 <span>/</span> 04
          </div>
          <div className="menu-intro">
            <div>
              <span className="eyebrow">Un menú para cada momento</span>
              <h2>
                Tu viaje,
                <br />
                <em>bien servido.</em>
              </h2>
            </div>
            <p>
              Desde un desayuno antes del vuelo hasta una bebida para bajar el
              ritmo. Lo local se disfruta mejor cuando hay tiempo — aunque sea
              poco.
            </p>
          </div>
          <div className="menu-panel">
            <div
              className="menu-tabs"
              role="tablist"
              aria-label="Categorías del menú"
            >
              {(["favoritos", "desayunos", "bebidas"] as MenuCategory[]).map(
                category => (
                  <button
                    key={category}
                    className={activeCategory === category ? "active" : ""}
                    onClick={() => setActiveCategory(category)}
                    role="tab"
                    aria-selected={activeCategory === category}
                  >
                    {category === "favoritos"
                      ? "Favoritos"
                      : category === "desayunos"
                        ? "Desayunos"
                        : "Bebidas"}
                  </button>
                )
              )}
            </div>
            <div className="menu-list">
              {menuItems[activeCategory].map((item, index) => (
                <div className="menu-item" key={item.name}>
                  <span className="menu-item-index">0{index + 1}</span>
                  <div className="menu-item-info">
                    <h3>
                      {item.name}
                      {item.tag && (
                        <span className="item-tag">
                          {item.tag === "signature" ? "De la casa" : "Morning"}
                        </span>
                      )}
                    </h3>
                    <p>{item.detail}</p>
                  </div>
                  <span className="menu-item-price">{item.price}</span>
                  <ArrowUpRight className="menu-item-arrow" size={18} />
                </div>
              ))}
            </div>
            <button
              className="button button-outline menu-full-button"
              onClick={() => setMenuOpen(true)}
            >
              Explorar el menú completo <ArrowRight size={17} />
            </button>
          </div>
        </section>

        <section className="location-section" id="ubicaciones">
          <div className="location-visual">
            <img
              src={ambienceImage}
              alt="Ambiente cálido y contemporáneo de Pizqué"
            />
            <div className="location-overlay" />
            <div className="location-quote">
              “El mejor lugar
              <br />
              para comenzar
              <br />
              <em>algo nuevo.</em>”
            </div>
          </div>
          <div className="location-copy section-pad">
            <div className="section-index">
              03 <span>/</span> 04
            </div>
            <span className="eyebrow">Dos puertas. Un mismo sabor.</span>
            <h2>
              Nos vemos
              <br />
              <em>en el camino.</em>
            </h2>
            <p>
              Estamos dentro del Aeropuerto Internacional de El Salvador para
              acompañar tu próximo destino con un sabor que se siente como casa.
            </p>
            <div className="location-cards">
              <div className="location-card">
                <span className="door-number">10</span>
                <div>
                  <h3>Puerta 10</h3>
                  <p>
                    Antes del despegue
                    <br />
                    Todos los días · 06:00 — 21:00
                  </p>
                </div>
                <Navigation size={18} />
              </div>
              <div className="location-card">
                <span className="door-number">16</span>
                <div>
                  <h3>Puerta 16</h3>
                  <p>
                    En el corazón de tu viaje
                    <br />
                    Todos los días · 06:00 — 21:00
                  </p>
                </div>
                <Navigation size={18} />
              </div>
            </div>
            <button
              className="text-link light"
              onClick={() => setMenuOpen(true)}
            >
              Cómo llegar <ArrowUpRight size={17} />
            </button>
          </div>
        </section>

        <section className="journal-section section-pad">
          <div className="section-topline">
            <span className="eyebrow">Desde nuestro diario</span>
            <a
              href="https://www.instagram.com/pizque_sv/"
              target="_blank"
              rel="noreferrer"
            >
              @pizque_sv <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="journal-heading">
            <h2>
              Un poco de Pizqué
              <br />
              <em>para llevar.</em>
            </h2>
            <p>
              Platos, bebidas, historias y pequeños momentos compartidos desde
              el aeropuerto.
            </p>
          </div>
          <div className="journal-grid">
            <div className="journal-card journal-card-large">
              <img src={drinkImage} alt="Bebida de temporada de Pizqué" />
              <span>01 — Taste notes</span>
            </div>
            <div className="journal-card journal-card-note">
              <Sparkles size={18} />
              <p>
                “Lo mejor de viajar es todo lo que descubres entre un lugar y
                otro.”
              </p>
              <span>— Pizqué journal</span>
            </div>
            <div className="journal-card journal-card-small">
              <img src={brunchImage} alt="Desayuno servido en Pizqué" />
              <span>02 — Good morning</span>
            </div>
          </div>
        </section>

        <section className="final-cta-section">
          <div className="final-cta-mark">
            <Plane size={18} /> <span>LOCAL TASTE / EL SALVADOR</span>
          </div>
          <h2>
            Tu próximo sabor
            <br />
            <em>está aquí.</em>
          </h2>
          <p>Haz una pausa. Descubre algo muy nuestro.</p>
          <button
            className="button button-light"
            onClick={() => setMenuOpen(true)}
          >
            Visítanos en el aeropuerto <ArrowUpRight size={17} />
          </button>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <span className="wordmark-main">
            PIZQUÉ<span className="wordmark-dot">.</span>
          </span>
          <span className="wordmark-sub">LOCAL TASTE</span>
        </div>
        <div className="footer-center">
          Sabores que hacen especial tu viaje.
          <br />
          <span>San Salvador · El Salvador</span>
        </div>
        <div className="footer-right">
          <a
            href="https://www.instagram.com/pizque_sv/"
            target="_blank"
            rel="noreferrer"
          >
            <Instagram size={16} /> Instagram
          </a>
          <span>© 2026 Pizqué</span>
        </div>
      </footer>

      {menuOpen && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="menu-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="menu-modal-title"
            onClick={event => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setMenuOpen(false)}
              aria-label="Cerrar"
            >
              <X size={20} />
            </button>
            <span className="eyebrow">Pizqué · Local Taste</span>
            <h2 id="menu-modal-title">
              El menú completo
              <br />
              <em>está por llegar.</em>
            </h2>
            <p>
              Estamos preparando una carta tan buena como el viaje. Mientras
              tanto, encuéntranos en Puerta 10 y Puerta 16 del Aeropuerto
              Internacional de El Salvador.
            </p>
            <div className="modal-details">
              <div>
                <MapPin size={16} />
                <span>Puerta 10 · Puerta 16</span>
              </div>
              <div>
                <Clock3 size={16} />
                <span>Todos los días · 06:00 — 21:00</span>
              </div>
              <div>
                <Utensils size={16} />
                <span>Local taste, made fresh</span>
              </div>
            </div>
            <button
              className="button button-primary"
              onClick={() => setMenuOpen(false)}
            >
              Entendido <ArrowRight size={17} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
