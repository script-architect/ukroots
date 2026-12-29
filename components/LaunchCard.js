"use client";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { WhatsApp } from "./BrandIcons";
import { waLink } from "@/lib/site";

const KEY = "ukroots-launch-seen";

/** "Launching soon" note: a corner card, once per visit. Google demotes pages with full-screen popups. */
export default function LaunchCard({ content }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(KEY)) return;
    const t = setTimeout(() => setOpen(true), 6000);
    return () => clearTimeout(t);
  }, []);

  const close = () => { sessionStorage.setItem(KEY, "1"); setOpen(false); };
  if (!open) return null;
  return (
    <aside className="launch" aria-label="Ukroots launching soon">
      <button type="button" className="launch__close" aria-label="Close" onClick={close}><X size={18} /></button>
      <div className="launch__body">
        <span className="launch__soon">{content.soonText}</span>
        <p>{content.message}</p>
        <a href={waLink("Hello Ukroots! Please tell me when you open.")} target="_blank" rel="noopener noreferrer" className="btn btn--primary" onClick={close}>
          <WhatsApp /> {content.ctaLabel}
        </a>
      </div>
    </aside>
  );
}
