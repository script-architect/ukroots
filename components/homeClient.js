"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  MountainSnow,
  Trees,
  Flame,
  Coffee,
  Sparkles,
  Home,
  Leaf,
  Sprout,
  Moon,
  MessageCircle,
} from "lucide-react";

const AUTO_SWITCH_MS = 10000;

const FEATURE_ICONS = {
  mountain: MountainSnow,
  tree: Trees,
  fire: Flame,
  tea: Coffee,
  spa: Sparkles,
  home: Home,
};

const AYURVEDA_ICONS = {
  seedling: Sprout,
  tea: Coffee,
  moon: Moon,
  spa: Sparkles,
};

export default function HomeClient({ content }) {
  const [popupOpen, setPopupOpen] = useState(false);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const lastFocusRef = useRef(null);
  const videoRefs = useRef([]);

  const heroVideos = content.hero.videos || [];
  const totalVideos = heroVideos.length;
  const safeIndex = totalVideos > 0 ? activeVideoIndex % totalVideos : 0;

  // Automatic 15-second rotation without manual controls
  useEffect(() => {
    if (totalVideos <= 1) return;
    const timer = window.setInterval(() => {
      setActiveVideoIndex((prev) => (prev + 1) % totalVideos);
    }, AUTO_SWITCH_MS);
    return () => window.clearInterval(timer);
  }, [totalVideos]);

  // Play active video smoothly and pause inactive ones
  useEffect(() => {
    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      vid.muted = true;
      vid.defaultMuted = true;
      vid.playsInline = true;
      if (idx === safeIndex) {
        const playPromise = vid.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {});
        }
      } else {
        vid.pause();
      }
    });
  }, [safeIndex]);

  // Reveal-on-scroll
  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");
    if (!reveals.length) return;

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      reveals.forEach((el) => io.observe(el));
      return () => io.disconnect();
    } else {
      reveals.forEach((el) => el.classList.add("in"));
    }
  }, []);

  // Launching-soon popup (auto-show after 2s, Escape key, focus restore)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      lastFocusRef.current = document.activeElement;
      setPopupOpen(true);
    }, 1800);

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setPopupOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (popupOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      if (lastFocusRef.current && typeof lastFocusRef.current.focus === "function") {
        lastFocusRef.current.focus();
      }
    }
  }, [popupOpen]);

  const closePopup = () => setPopupOpen(false);

  const {
    whatsappUrl,
    hero,
    luxuryStay,
    consciousLuxury,
    whyBook,
    pullQuote,
    authenticHimalayas,
    accommodations,
    wellnessPhilosophy,
    everydayAyurveda,
    villageExperiences,
    treatments,
    journal,
    cta,
    launchPopup,
  } = content;

  return (
    <main className="w-full overflow-x-clip">
      {/* ============================ HERO (AUTO 15s VIDEO SHOWCASE) ============================ */}
      <section className="hero relative">
        {/* Instant background image fallback */}
        <div
          className="hero__bg"
          style={{ backgroundImage: `url('${hero.bgImage}')` }}
          aria-hidden="true"
        />

        {/* Crossfading background videos (auto-changes every 15 seconds) */}
        {totalVideos > 0 && (
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden bg-[#14171d]"
            style={{ zIndex: 0 }}
            aria-hidden="true"
          >
            {heroVideos.map((vid, idx) => {
              const isCurrent = idx === safeIndex;
              return (
                <video
                  key={vid.src}
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  src={vid.src}
                  poster={hero.bgImage}
                  autoPlay={isCurrent}
                  loop
                  muted
                  playsInline
                  preload={idx === 0 || idx === 1 ? "auto" : "metadata"}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1500ms] ease-in-out ${
                    isCurrent ? "opacity-100" : "opacity-0"
                  }`}
                />
              );
            })}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(16,20,24,0.42) 0%, rgba(16,20,24,0.58) 100%)",
              }}
            />
          </div>
        )}

        <div className="hero__inner relative" style={{ zIndex: 2 }}>
          <p className="hero__tagline">{hero.tagline}</p>
          <h1>{hero.title}</h1>
          <p className="hero__sub">{hero.subtitle}</p>
          <p className="hero__desc">{hero.description}</p>
          <a href={hero.cta.href} className="btn btn--light">
            {hero.cta.label}{" "}
            <ArrowRight className="arrow" size={16} strokeWidth={2} />
          </a>
        </div>
      </section>

      {/* ==================== LUXURY WELLNESS STAY ==================== */}
      <section className="section" id={luxuryStay.id}>
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow">{luxuryStay.eyebrow}</span>
            <h2 className="h-section">{luxuryStay.title}</h2>
            <p className="lead italic text-[var(--sage)]">{luxuryStay.lead}</p>
          </div>
          <div className="split reveal">
            <div className="split__media collage">
              <img
                className="collage__a"
                src={luxuryStay.collagePrimary.src}
                alt={luxuryStay.collagePrimary.alt}
              />
              <img
                className="collage__b"
                src={luxuryStay.collageSecondary.src}
                alt={luxuryStay.collageSecondary.alt}
              />
              <div className="split__badge">
                {luxuryStay.badgeTitle}
                <span>{luxuryStay.badgeSubtitle}</span>
              </div>
            </div>
            <div className="split__content">
              <h3 className="text-[clamp(1.6rem,2.6vw,2.1rem)] mb-2">
                {luxuryStay.heading}
              </h3>
              <p>{luxuryStay.description}</p>
              <p className="text-[var(--sage)] font-medium">
                {luxuryStay.highlight}
              </p>
              <ul className="feature-list">
                {luxuryStay.features.map((item) => {
                  const Icon = FEATURE_ICONS[item.icon] || Sparkles;
                  return (
                    <li key={item.label}>
                      <span className="ic">
                        <Icon size={17} strokeWidth={1.8} />
                      </span>
                      <b>{item.label}</b>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONSCIOUS LUXURY + 4 CARDS ================= */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow">{consciousLuxury.eyebrow}</span>
            <h2 className="h-section">{consciousLuxury.title}</h2>
            <p className="lead">{consciousLuxury.lead}</p>
          </div>
          <div className="grid grid--4 reveal">
            {consciousLuxury.cards.map((card) => (
              <article className="ecard" key={card.title}>
                <div className="ecard__media">
                  <img src={card.image} alt={card.alt} />
                  <span className="ecard__emoji">{card.emoji}</span>
                </div>
                <div className="ecard__body">
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== WHY BOOK AT UKROOTS ==================== */}
      <section className="section">
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow">{whyBook.eyebrow}</span>
            <h2 className="h-section">{whyBook.title}</h2>
          </div>
          <div className="grid grid--3 reveal">
            {whyBook.cards.map((card) => (
              <div className="ncard" key={card.num}>
                <div className="ncard__num">{card.num}</div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================== PULL QUOTE ====================== */}
      <section className="section--tight section--alt">
        <div className="container">
          <p className="pullquote reveal">{pullQuote}</p>
        </div>
      </section>

      {/* ============= EXPERIENCE THE HIMALAYAS AUTHENTICALLY ============= */}
      <section className="section">
        <div className="container">
          <div className="split split--reverse reveal">
            <div className="split__media">
              <img
                src={authenticHimalayas.image}
                alt={authenticHimalayas.alt}
              />
            </div>
            <div className="split__content">
              <span className="eyebrow">{authenticHimalayas.eyebrow}</span>
              <h2 className="h-section">{authenticHimalayas.title}</h2>
              <p>{authenticHimalayas.description}</p>
              <ul className="check-list">
                {authenticHimalayas.points.map((point) => (
                  <li key={point}>
                    <Leaf
                      size={16}
                      strokeWidth={2}
                      className="text-[var(--sage)] mt-1 shrink-0"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== ACCOMMODATIONS ==================== */}
      <section className="section section--alt" id={accommodations.id}>
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow">{accommodations.eyebrow}</span>
            <h2 className="h-section">{accommodations.title}</h2>
            <p className="lead">{accommodations.lead}</p>
          </div>
          <div className="stay-stack reveal">
            {accommodations.stays.map((stay) => (
              <article
                className={`stay-card stay-card--${stay.align}`}
                key={stay.title}
              >
                <div className="stay-card__inner">
                  <div className="stay-card__media">
                    <img src={stay.image} alt={stay.alt} />
                  </div>
                  <div className="stay-card__body">
                    <span className="stay-card__num">{stay.num}</span>
                    <h3>{stay.title}</h3>
                    <p>{stay.description}</p>
                    <Link href={stay.href} className="stay-link">
                      {stay.ctaLabel} <ArrowRight size={15} strokeWidth={2} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============= AYURVEDA, YOGA & NATURAL HEALING ============= */}
      <section className="section">
        <div className="container">
          <div className="split reveal">
            <div className="split__content">
              <span className="eyebrow">{wellnessPhilosophy.eyebrow}</span>
              <h2 className="h-section">{wellnessPhilosophy.title}</h2>
              <p>{wellnessPhilosophy.description}</p>
              <Link href={wellnessPhilosophy.href} className="btn btn--outline mt-2">
                {wellnessPhilosophy.ctaLabel}{" "}
                <ArrowRight className="arrow" size={16} strokeWidth={2} />
              </Link>
            </div>
            <div className="split__media">
              <img
                src={wellnessPhilosophy.image}
                alt={wellnessPhilosophy.alt}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==================== EVERYDAY AYURVEDA ==================== */}
      <section className="section section--alt">
        <div className="container">
          <div className="split split--reverse reveal">
            <div className="split__media">
              <img src={everydayAyurveda.image} alt={everydayAyurveda.alt} />
            </div>
            <div className="split__content">
              <span className="eyebrow">{everydayAyurveda.eyebrow}</span>
              <h2 className="h-section">{everydayAyurveda.title}</h2>
              <p>{everydayAyurveda.description}</p>
              <ul className="check-list">
                {everydayAyurveda.points.map((point) => {
                  const Icon = AYURVEDA_ICONS[point.icon] || Sparkles;
                  return (
                    <li key={point.text}>
                      <Icon
                        size={16}
                        strokeWidth={2}
                        className="text-[var(--sage)] mt-1 shrink-0"
                      />
                      <span>{point.text}</span>
                    </li>
                  );
                })}
              </ul>
              <p className="pullquote text-left text-[1.5rem] mt-[26px]">
                {everydayAyurveda.quote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============= VILLAGE EXPERIENCES (dark band) ============= */}
      <section className="section section--dark">
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow">{villageExperiences.eyebrow}</span>
            <h2 className="h-section">{villageExperiences.title}</h2>
          </div>
          <div className="grid grid--3 reveal">
            {villageExperiences.cards.map((card) => (
              <article className="xcard" key={card.title}>
                <img src={card.image} alt={card.alt} />
                <div className="xcard__body">
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== TREATMENTS ==================== */}
      <section className="section" id={treatments.id}>
        <div className="container">
          <div className="treatments-box reveal">
            <h2 className="treatments-box__title">{treatments.title}</h2>
            <div className="treatment-icons">
              {treatments.items.map((item) => (
                <Link
                  className="treatment-icon"
                  href={item.href}
                  aria-label={item.ariaLabel}
                  key={item.href}
                >
                  <img src={item.image} alt={item.alt} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== THE JOURNAL ==================== */}
      <section className="section section--alt" id={journal.id}>
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow">{journal.eyebrow}</span>
            <h2 className="h-section">{journal.title}</h2>
            <p className="lead">{journal.lead}</p>
          </div>
          <div className="journal reveal">
            {journal.posts.map((post) => (
              <Link className="post" href={post.href} key={post.href}>
                <img src={post.image} alt={post.alt} />
                <div className="post__body">
                  <span className="post__tag">{post.tag}</span>
                  <h4>{post.title}</h4>
                  <p>{post.description}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="center reveal mt-9">
            <Link href={journal.ctaHref} className="btn btn--outline">
              {journal.ctaLabel}{" "}
              <ArrowRight className="arrow" size={16} strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== CTA / BEGIN JOURNEY ==================== */}
      <section className="cta" id={cta.id}>
        <div
          className="cta__bg"
          style={{ backgroundImage: `url('${cta.bgImage}')` }}
        />
        <div className="cta__inner">
          <span className="eyebrow">{cta.eyebrow}</span>
          <h2 className="h-display">{cta.title}</h2>
          <p className="text-[#ece9e1] text-[1.1rem]">{cta.description}</p>
          <div className="cta__btns">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <MessageCircle size={17} strokeWidth={2} /> {cta.primaryLabel}
            </a>
            <Link href={cta.secondaryHref} className="btn btn--ghost-light">
              {cta.secondaryLabel}
            </Link>
          </div>
          <p className="pullquote text-white mt-12 text-[1.5rem]">
            {cta.quote}
          </p>
        </div>
      </section>

      {/* ==================== LAUNCHING SOON POPUP ==================== */}
      <div
        className={`launch-popup${popupOpen ? " open" : ""}`}
        id="launchPopup"
        aria-hidden={!popupOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) closePopup();
        }}
      >
        <div
          className="launch-card"
          role="dialog"
          aria-modal="true"
          aria-label="Ukroots launching soon"
        >
          <button
            type="button"
            className="launch-close"
            aria-label="Close popup"
            onClick={closePopup}
          >
            &times;
          </button>
          <div className="launch-card__media">
            <img src={launchPopup.image} alt={launchPopup.alt} />
          </div>
          <div className="launch-card__body">
            <span className="launch-eyebrow">{launchPopup.eyebrow}</span>
            <h3 className="launch-title">{launchPopup.title}</h3>
            <div className="launch-soon">{launchPopup.soonText}</div>
            <p className="launch-msg">{launchPopup.message}</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary launch-cta"
            >
              <MessageCircle size={17} strokeWidth={2} /> {launchPopup.ctaLabel}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}