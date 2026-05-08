import React, { useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  CalendarDays,
  ExternalLink,
  MapPin,
  Phone,
  ShoppingBag,
  Star,
  Utensils,
  Award,
  Clock,
  ChevronRight,
} from "lucide-react";
import "./styles.css";

/* ── Brand data ───────────────────────────────────────────────────── */
const data = {
  slug: "karim-s-entally",
  company: "Karim's Entally",
  category: "Restaurant / Mughlai cuisine / heritage menu",
  city: "Kolkata / Entally",
  source:
    "https://www.notintown.net/article-details/801/karim-s-entally-launches-heritage-menu-reviving-old-calcutta-flavours.html",
  recent:
    "September 2025 article reports Karim's Entally launched a heritage menu to revive old Calcutta flavours.",
  product:
    "Mughlai and old-Calcutta heritage dishes, restaurant dining, seasonal/menu campaign.",
  audience:
    "Kolkata Mughlai food lovers, old-Calcutta food nostalgia seekers, families, and heritage cuisine diners.",
  mood: "Mughlai classics, family dining, historic Calcutta flavours.",
  tone: "Nostalgic, flavour-rich, celebratory, heritage-led.",
  hero: "Old Calcutta Flavours Return",
  cta: "Call to Reserve",
  pain:
    "Press coverage around the heritage menu may not convert without a clear menu page, Google visibility, and reservation/call CTA.",
  improve:
    "Create a menu-campaign landing page that turns article readers into visits and calls.",
  personalization:
    "September 2025 heritage menu launch and Entally / old-Calcutta flavour positioning.",
  brandLine:
    "Mughlai classics, family dining, historic Calcutta flavours. Nostalgic, flavour-rich, celebratory, heritage-led.",
  phone: "",
  website: "",
  email: "",
  contactHref: "",
  services: ["Heritage Menu", "Mughlai Dishes", "Seasonal Menu Launch", "Entally Dine-in"],
  sections: ["Hero", "Heritage Menu Highlights", "Dish Story Cards", "Reserve a Table"],
  words: ["Heritage Menu", "Mughlai Dishes", "Seasonal Specials", "Entally Location"],
};

/* ── Mughlai food images ──────────────────────────────────────────── */
const IMAGES = [
  "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=80", // biryani
  "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=80",  // curry
  "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",  // kebabs
  "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=900&q=80",  // indian spread
  "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=900&q=80",  // tandoor
];

const contactHref =
  data.email ? "mailto:" + data.email :
  data.phone ? "tel:" + data.phone.replace(/\s/g, "") :
  /^https?:/i.test(data.contactHref) ? data.contactHref :
  /^https?:/i.test(data.website)     ? data.website :
  data.source || "#contact";

/* ── Menu card data ───────────────────────────────────────────────── */
const menuHighlights = [
  {
    tag: "Heritage Signature",
    title: "Kolkata Biryani",
    desc: "Fragrant long-grain rice cooked with slow-marinated mutton, golden saffron, and rose-water — the crown of old Calcutta tables.",
    img: IMAGES[0],
  },
  {
    tag: "Mughlai Classic",
    title: "Reshmi Kebab",
    desc: "Silken minced seekh kebabs grilled over live charcoal, brushed with house spice butter and served with mint chutney.",
    img: IMAGES[2],
  },
  {
    tag: "Slow-Cooked",
    title: "Nihari Gosht",
    desc: "An overnight reduction of bone-in shank cooked with whole spices — the quintessential Mughal dawn meal, served at dusk.",
    img: IMAGES[1],
  },
  {
    tag: "Seasonal Launch",
    title: "Heritage Thali",
    desc: "A curated spread of six signature preparations celebrating the September 2025 heritage menu relaunch at Entally.",
    img: IMAGES[3],
  },
];

/* ── Rail items ───────────────────────────────────────────────────── */
const railItems = [
  { num: "01", title: "Heritage Menu", img: IMAGES[0] },
  { num: "02", title: "Mughlai Dishes", img: IMAGES[1] },
  { num: "03", title: "Seasonal Specials", img: IMAGES[2] },
  { num: "04", title: "Dine at Entally", img: IMAGES[3] },
];

/* ── Proof points ─────────────────────────────────────────────────── */
const proofPoints = [
  {
    icon: <MapPin size={24} />,
    title: "Entally, Kolkata",
    desc: "Rooted in the heart of old Calcutta — serving heritage recipes to the neighbourhood for decades.",
  },
  {
    icon: <Award size={24} />,
    title: "Heritage Menu",
    desc: "September 2025 launch bringing lost old-Calcutta Mughlai recipes back to the table.",
  },
  {
    icon: <Star size={24} />,
    title: "Press Recognised",
    desc: "Featured for reviving authentic Calcutta flavours in a city hungry for culinary nostalgia.",
  },
];

/* ── App ──────────────────────────────────────────────────────────── */
function App() {
  /* Intersection observer for scroll-fade animations */
  const observerRef = useRef(null);
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.style.opacity = "1";
            e.target.style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(28px)";
      el.style.transition = "opacity .65s ease, transform .65s ease";
      observerRef.current.observe(el);
    });
    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <main className="site">
      {/* ── NAV ─────────────────────────────────────────────────── */}
      <nav className="nav" aria-label="Primary navigation">
        <a className="brand" href="#top">
          <div className="mark">K</div>
          <div className="brand-text">
            <strong>{data.company}</strong>
            <small>Heritage Mughlai · Entally, Kolkata</small>
          </div>
        </a>
        <div className="navlinks">
          <a href="#menu">Menu</a>
          <a href="#story">Our Story</a>
          <a href="#contact">Reserve</a>
        </div>
        <a className="navcta" href={contactHref}>
          <span>Reserve a Table</span>
          <ArrowRight size={16} />
        </a>
      </nav>

      {/* ── HERO ────────────────────────────────────────────────── */}
      <header className="hero" id="top">
        <div className="heroInner">
          {/* Copy */}
          <div className="heroCopy">
            <div className="heroBadge anim-up">
              <span></span>
              Heritage Menu · September 2025
            </div>
            <h1 className="heroTitle anim-up d1">
              {data.hero} — <em>to Karim's Entally</em>
            </h1>
            <p className="heroLede anim-up d2">
              Savour Mughlai classics and old-Calcutta recipes carefully
              restored for a new generation. Family dining, celebratory
              gatherings, and heritage flavours — all under one roof in Entally.
            </p>
            <div className="actions anim-up d3">
              <a className="btn btn-primary" href={contactHref}>
                {data.cta} <ArrowRight size={18} />
              </a>
              {data.source && (
                <a className="btn btn-secondary" href={data.source} target="_blank" rel="noopener noreferrer">
                  Read the Press Story <ExternalLink size={16} />
                </a>
              )}
            </div>
            <div className="chipRow anim-up d4">
              {["Mughlai Cuisine", "Heritage Menu", "Family Dining", "Entally, Kolkata"].map((c) => (
                <span className="chip" key={c}>{c}</span>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="heroVisual anim-in d2">
            <img src={IMAGES[0]} alt="Karim's Entally — Heritage biryani" loading="eager" />
            <div className="heroOverlay">
              <div className="label">Karim's Entally</div>
              <h3>Heritage Biryani</h3>
              <p>Slow-cooked, saffron-kissed — an old-Calcutta icon</p>
            </div>
            <div className="floatBadge pos1">
              <Star size={15} /> <span>Heritage Menu Launch</span>
            </div>
            <div className="floatBadge pos2">
              <MapPin size={15} /> <span>Entally, Kolkata</span>
            </div>
          </div>
        </div>
      </header>

      {/* ── RAIL ────────────────────────────────────────────────── */}
      <section className="rail" aria-label="Menu highlights strip">
        {railItems.map((item) => (
          <article key={item.num}>
            <img src={item.img} alt={item.title} loading="lazy" />
            <div className="railContent">
              <div className="railNum">{item.num}</div>
              <div className="railTitle">{item.title}</div>
            </div>
          </article>
        ))}
      </section>

      {/* ── MENU SHOWCASE ───────────────────────────────────────── */}
      <section className="section" id="menu">
        <div className="container">
          <div className="split">
            <div className="sectionHead reveal">
              <p className="eyebrow">Heritage Menu</p>
              <div className="ornament">✦ Est. Entally</div>
              <h2>Dishes That Tell Old Calcutta's Story</h2>
              <p>
                Each plate on the September 2025 heritage menu is rooted in a
                recipe that once defined Mughlai dining in Calcutta — reinterpreted
                with the finest seasonal produce available at Entally market.
              </p>
              <p style={{ marginTop: "1rem" }}>
                {data.pain}
              </p>
              <a className="btn btn-primary" href={contactHref} style={{ marginTop: "1.6rem", display: "inline-flex" }}>
                Ask About the Menu <ChevronRight size={17} />
              </a>
            </div>

            <div className="productGrid">
              {menuHighlights.map((card, i) => (
                <div className="productCard reveal" key={card.title} style={{ transitionDelay: `${i * 0.1}s` }}>
                  <img src={card.img} alt={card.title} loading="lazy" />
                  <div className="productCard-body">
                    <span className="productCard-tag">{card.tag}</span>
                    <h3>{card.title}</h3>
                    <p>{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── QUOTE BAND ──────────────────────────────────────────── */}
      <div className="quoteBand">
        <div className="container">
          <blockquote>
            "Reviving old Calcutta flavours — one heritage recipe at a time."
          </blockquote>
          <cite>— Karim's Entally · Heritage Menu Launch · September 2025</cite>
        </div>
      </div>

      {/* ── PROOF BAND ──────────────────────────────────────────── */}
      <section className="proofBand section" id="story">
        <div className="container">
          <div className="proofBandInner">
            <div className="reveal">
              <p className="eyebrow">Why It Matters</p>
              <h2>{data.improve}</h2>
              <p style={{ marginTop: ".8rem" }}>
                {data.personalization}
              </p>
            </div>
            <div className="proofGrid">
              {proofPoints.map((p, i) => (
                <div className="proofCard reveal" key={p.title} style={{ transitionDelay: `${i * 0.1}s` }}>
                  {p.icon}
                  <strong>{p.title}</strong>
                  <span>{p.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PRESS STRIP ─────────────────────────────────────────── */}
      <div className="pressBand">
        <div className="container">
          <div className="pressInner">
            <span className="pressLabel">Featured in</span>
            <div className="pressItems">
              <span className="pressItem"><Star size={13} /> NotInTown.net</span>
              <span className="pressItem"><Award size={13} /> September 2025 Press</span>
              <span className="pressItem"><Utensils size={13} /> Calcutta Food Heritage</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── CONTACT ─────────────────────────────────────────────── */}
      <section className="section" id="contact">
        <div className="container">
          <div className="contactSection">
            <div className="reveal">
              <p className="eyebrow">Outreach Concept</p>
              <h2>{data.company} deserves a landing page as rich as its heritage.</h2>
              <p>
                {data.recent}
              </p>
              <p style={{ marginTop: ".8rem" }}>
                This concept mockup by Pantechsoft shows how a category-matched
                campaign page — built around the September 2025 heritage menu
                launch — turns press coverage into reservations and calls.
              </p>
            </div>

            <div className="contactCard reveal">
              <div className="contactCard-img">
                <img src={IMAGES[4]} alt="Karim's Entally dining" loading="lazy" />
                <div className="contactCard-img-overlay">Reserve a Table</div>
              </div>
              <div className="contactCard-body">
                <strong>Experience the Heritage Menu</strong>
                <p>Call or visit Karim's Entally, Entally, Kolkata to book your table and explore the September 2025 heritage menu.</p>
                {data.phone && (
                  <a className="contactCard-link" href={"tel:" + data.phone.replace(/\s/g, "")}>
                    <Phone size={16} /> {data.phone}
                  </a>
                )}
                {data.source && (
                  <a className="contactCard-link" href={data.source} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={16} /> Read the full press story
                  </a>
                )}
                <a className="btn btn-primary" href={contactHref} style={{ marginTop: "4px" }}>
                  {data.cta} <ArrowRight size={17} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────── */}
      <footer>
        <p>
          Concept mockup by <strong style={{ color: "rgba(255,255,255,.7)" }}>Pantechsoftware</strong> Not affiliated with {data.company} . 
         · {data.city}
        </p>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
