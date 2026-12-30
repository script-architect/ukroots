"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, House, Leaf, Mail, MapPin, Menu, Phone, PhoneCall, X } from "lucide-react";
import { WhatsApp } from "./BrandIcons";

/** The little mountain that draws itself under a link. */
const RidgeLine = () => (
  <svg className="nav__ridge" viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true">
    <path d="M1 12 24 9 38 3l9 5 12-6 15 8 25 2" pathLength="1" />
  </svg>
);

const links = (item) => item.columns?.flatMap((c) => [c, ...c.items]) || item.subItems || [];

export default function HeaderClient({ info, items }) {
  const path = usePathname();
  const home = path === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(null);
  const [preview, setPreview] = useState(null);
  const [warm, setWarm] = useState(false); // small-menu photos load once someone reaches for the menu
  const [drawer, setDrawer] = useState(false);
  const timer = useRef(0);
  const head = useRef(null);
  const menu = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 24);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    const onDown = (e) => { if (!head.current?.contains(e.target)) setOpen(null); };
    addEventListener("keydown", onKey);
    addEventListener("pointerdown", onDown);
    return () => { removeEventListener("keydown", onKey); removeEventListener("pointerdown", onDown); };
  }, [open]);

  const show = (item) => { clearTimeout(timer.current); setWarm(true); setOpen(item?.label ?? null); setPreview(null); };
  const enter = (item) => (e) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    setWarm(true);
    const next = links(item).length ? item : null;
    // a short pause stops panels flashing open as the pointer crosses the bar
    if (open !== (next?.label ?? null)) timer.current = setTimeout(() => show(next), 90);
  };
  const leave = (e) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(null), 180);
  };
  const done = () => { clearTimeout(timer.current); setOpen(null); setDrawer(false); if (menu.current?.matches("[popover]:popover-open")) menu.current.hidePopover(); };
  const current = (item) => (item.href === "/" ? home : path === item.href || links(item).some((l) => l.href === path));
  const active = items.find((i) => i.label === open);
  const shot = preview || active?.photo;

  const spot = ["/", "/about-us", "", "/contact-us"].indexOf(path); // where the light in the phone bar rests
  const tab = (href, Icon, label) => (
    <Link href={href} aria-current={path === href ? "page" : undefined}><Icon size={21} strokeWidth={1.8} />{label}</Link>
  );
  const book = (className) => (
    <a href={info.bookNowHref} target="_blank" rel="noopener noreferrer" className={className} onClick={done}>
      <WhatsApp size={17} /> {info.bookNowLabel}
    </a>
  );
  const sub = (link, i) => (
    <Link key={link.label} href={link.href} prefetch={false} onClick={done} style={{ "--i": i }} aria-current={path === link.href ? "page" : undefined}
      onPointerEnter={() => link.photo && setPreview(link.photo)}>{link.label || link.title}</Link>
  );

  return (
    <>
      <header
        ref={head} className="site-head" onPointerLeave={leave}
        data-over={(home && !scrolled && !open) || undefined} data-home={home || undefined} data-small={scrolled || undefined}
      >
        {/* phones: a sun crosses the ridge as the page scrolls */}
        <span className="scene" aria-hidden="true">
          <i />
          <svg viewBox="0 0 400 40" preserveAspectRatio="none">
            <path d="M0 40V27l38-14 26 9 44-19 34 17 30-8 46 15 40-20 36 13 32-9 40 16 34-11v24Z" />
          </svg>
          <svg viewBox="0 0 400 40" preserveAspectRatio="none">
            <path d="m0 27 38-14 26 9 44-19 34 17 30-8 46 15 40-20 36 13 32-9 40 16 34-11" />
          </svg>
        </span>
        <div className="site-head__bar">
          <Link href="/" className="site-head__logo" aria-label="Ukroots home" onClick={done}>
            <Image src={info.logoPath} alt="" width={96} height={96} loading="eager" />
            <Image src={info.whiteLogoPath} alt="" width={96} height={96} loading="eager" />
          </Link>

          <nav className="nav" aria-label="Main">
            <ul>
              {items.filter((i) => i.href !== "/").map((item, i) => {
                const has = links(item).length > 0;
                const on = open === item.label;
                const few = !item.columns && item.subItems?.length <= 4;
                return (
                  <li key={item.label} style={{ "--i": i }} data-open={on || undefined} onPointerEnter={enter(item)}>
                    <Link href={item.href} className="nav__link" onClick={done} aria-current={current(item) ? "true" : undefined}>{item.label}<RidgeLine /></Link>
                    {has && (
                      <button type="button" aria-expanded={on} aria-label={`${item.label} menu`} onClick={(e) => (e.detail === 0 && on ? setOpen(null) : show(item))}>
                        <ChevronDown size={15} />
                      </button>
                    )}
                    {has && few && (
                      <div className="sheet nook" inert={!on} style={{ "--n": item.subItems.length }}>
                        <div className="nook__row">
                          {item.subItems.map((s, k) => (
                            <Link key={s.label} href={s.href} prefetch={false} onClick={done} style={{ "--i": k }} aria-current={path === s.href ? "page" : undefined}>
                              <span className={`nook__pic${s.href === "/a-frame" ? " nook__pic--a" : ""}`}>{warm && s.photo && <Image src={s.photo} alt="" fill sizes="200px" />}</span>
                              <b>{s.label}</b>
                            </Link>
                          ))}
                        </div>
                        <Link href={item.href} prefetch={false} onClick={done} className="nook__all">See all: {item.label}</Link>
                      </div>
                    )}
                    {has && !few && (
                      <div className="sheet" inert={!on}>
                        <div className="sheet__in">
                          {item.columns ? (
                            <div className="sheet__cols">
                              {item.columns.map((c, k) => (
                                <div key={c.title} style={{ "--i": k }} onPointerEnter={() => setPreview(c.photo)}>
                                  <Link href={c.href} prefetch={false} onClick={done} className="sheet__title">{c.title}</Link>
                                  <ul>{c.items.filter((s) => s.href !== c.href).map((s) => <li key={s.href}><Link href={s.href} prefetch={false} onClick={done} aria-current={path === s.href ? "page" : undefined}>{s.label}</Link></li>)}</ul>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="sheet__list">{item.subItems.map(sub)}</div>
                          )}
                          <Link href={item.href} prefetch={false} onClick={done} className="sheet__pic">
                            {on && shot && <Image key={shot} src={shot} alt="" fill sizes="340px" />}
                            <span>See all: {item.label}</span>
                          </Link>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="site-head__act">
            <a href={info.phoneHref} className="site-head__tel" aria-label={`Call ${info.phone}`}><Phone size={17} /><span>{info.phone}</span></a>
            {book("btn btn--primary")}
          </div>
        </div>
      </header>

      {/* phones and tablets: a floating bar, with WhatsApp in the middle */}
      <nav className="dock" aria-label="Quick links" style={{ "--at": spot }} data-lit={spot < 0 ? undefined : spot}>
        {tab("/", House, "Home")}
        {tab("/about-us", Leaf, "About")}
        <a href={info.chatHref} target="_blank" rel="noopener noreferrer" className="dock__chat" aria-label="Chat with Ukroots on WhatsApp"><WhatsApp size={27} /></a>
        {tab("/contact-us", PhoneCall, "Contact")}
        <button type="button" popoverTarget="menu" onClick={() => { if (!("popover" in HTMLElement.prototype)) setDrawer(true); }}><Menu size={21} strokeWidth={1.8} />Menu</button>
      </nav>

      {/* a native popover: it opens without waiting for JavaScript, and handles Escape and focus itself */}
      <div className="drawer" id="menu" popover="auto" ref={menu} role="dialog" aria-label="Menu" data-open={drawer || undefined}>
        <div className="drawer__top">
          <Image src={info.whiteLogoPath} alt="Ukroots" width={96} height={96} />
          <button type="button" popoverTarget="menu" popoverTargetAction="hide" aria-label="Close menu" onClick={() => setDrawer(false)}><X size={24} /></button>
        </div>
        <ul className="drawer__list">
          {items.map((item, i) => {
            const subs = item.columns?.map((c) => ({ label: c.title, href: c.href, more: c.items.filter((s) => s.href !== c.href) })) || item.subItems;
            return (
              <li key={item.label} style={{ "--i": i }}>
                <Link href={item.href} prefetch={false} onClick={done} className="drawer__link" aria-current={current(item) ? "true" : undefined}>{item.label}</Link>
                {subs && (
                  <details name="menu">
                    <summary aria-label={`${item.label} pages`}><ChevronDown size={22} /></summary>
                    <div>
                      {subs.map((s) => (
                        <div key={s.label} className={s.more?.length ? "drawer__group" : undefined}>
                          <Link href={s.href} prefetch={false} onClick={done}>{s.label}</Link>
                          {s.more?.length > 0 && <p>{s.more.map((m) => <Link key={m.href} href={m.href} prefetch={false} onClick={done}>{m.label}</Link>)}</p>}
                        </div>
                      ))}
                    </div>
                  </details>
                )}
              </li>
            );
          })}
        </ul>
        <div className="drawer__foot">
          {book("btn btn--light")}
          <a href={info.phoneHref}><Phone size={17} />{info.phone}</a>
          <a href={`mailto:${info.emailAddress}`}><Mail size={17} />{info.emailAddress}</a>
          <span><MapPin size={17} />{info.locationTitle}, {info.address}</span>
        </div>
      </div>
    </>
  );
}
