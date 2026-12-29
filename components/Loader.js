import LoaderWatch from "./LoaderWatch";
import "./loader.css";

// Runs before the first paint: waits for the page and its main photo, then lifts the loader away.
// A readable page is never held back more than 2.5 seconds for its photo.
// If everything was quick the loader never appears at all.
const watch = `(()=>{const d=document.documentElement,done=()=>{if(d.dataset.page)return;const l=document.getElementById("loader");d.dataset.page=l&&+getComputedStyle(l).opacity>.05?"out":"in"};const wait=()=>{const i=document.querySelector("main img[fetchpriority=high]");if(!i||i.complete)return done();i.addEventListener("load",done);i.addEventListener("error",done);setTimeout(done,2500)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",wait):wait();setTimeout(done,7500)})()`;

/** Sunrise in an arched window, shown only when a page is slow to arrive. */
export default function Loader() {
  return (
    <>
      <div className="loader" id="loader" aria-hidden="true">
        <div className="loader__win">
          <svg className="far" viewBox="0 0 230 120" preserveAspectRatio="none"><path d="M0 74 34 40l26 20 38-44 34 38 28-20 36 30 34-24v80H0Z" /></svg>
          <i />
          <svg className="near" viewBox="0 0 230 100" preserveAspectRatio="none"><path d="M0 58 40 30l34 22 42-34 40 32 30-16 44 26v42H0Z" /></svg>
        </div>
        <svg className="loader__line" viewBox="0 0 320 22"><path pathLength="1" d="m2 18 52-9 30 6 44-13 40 12 36-8 44 11 34-7 36 8" /></svg>
        <div className="loader__logo" />
        <p>The hills are waking up</p>
        <svg className="loader__edge" viewBox="0 0 1440 90" preserveAspectRatio="none"><path d="M0 0h1440v30l-130 34-150-40-170 52-190-48-160 40-210-54-170 46-130-30L0 62Z" /></svg>
      </div>
      <script dangerouslySetInnerHTML={{ __html: watch }} />
      <LoaderWatch />
    </>
  );
}
