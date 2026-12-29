"use client";
import { useState } from "react";
import Pic from "./Pic";
import { WhatsApp } from "./BrandIcons";
import { waLink } from "@/lib/site";

const Field = ({ label, children }) => <label className="field"><span>{label}</span>{children}</label>;
const today = () => new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD, local time

/** Contact and booking enquiry. Nothing is stored: it opens WhatsApp with the message filled in. */
export default function EnquiryForm({ booking = false, stays = [] }) {
  const [checkin, setCheckin] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const lines = [...new FormData(e.currentTarget)].filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v.trim()}`);
    const hello = booking ? "Hello Ukroots! I'd like to request a booking." : "Hello Ukroots! I'd like to enquire.";
    window.open(waLink([hello, "", ...lines].join("\n")), "_blank", "noopener");
  };

  return (
    <form className="form" onSubmit={submit}>
      {stays.length > 0 && (
        <fieldset className="pick">
          <legend>Where would you like to stay?</legend>
          <div>{stays.map(([name, src], i) => <label key={name}><input type="radio" name="Accommodation" value={name} defaultChecked={!i} /><i><Pic src={src} alt="" sizes="160px" /></i><b>{name}</b></label>)}</div>
        </fieldset>
      )}
      <Field label="Your name"><input name="Name" required autoComplete="name" /></Field>
      <Field label="Phone"><input name="Phone" type="tel" required autoComplete="tel" pattern="[0-9+\-\s\(\)]{7,18}" title="A valid phone number" /></Field>
      {booking ? (
        <>
          <Field label="Check-in">
            <input name="Check-in" type="date" required value={checkin} onFocus={(e) => { e.target.min = today(); }} onChange={(e) => setCheckin(e.target.value)} />
          </Field>
          <Field label="Check-out">
            <input name="Check-out" type="date" required min={checkin || undefined} onFocus={(e) => { e.target.min = checkin || today(); }} />
          </Field>
          <Field label="Guests"><input name="Guests" type="number" min="1" max="60" defaultValue="2" required /></Field>
        </>
      ) : (
        <div className="form__wide"><Field label="Email (optional)"><input name="Email" type="email" autoComplete="email" /></Field></div>
      )}
      <div className="form__wide">
        <Field label={booking ? "Preferences or wellness interests (optional)" : "How can we help?"}>
          <textarea name="Message" rows={4} required={!booking} />
        </Field>
      </div>
      <button type="submit" className="btn btn--primary form__wide"><WhatsApp /> {booking ? "Send booking request" : "Send on WhatsApp"}</button>
    </form>
  );
}
