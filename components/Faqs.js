import JsonLd from "./JsonLd";
import { faqLd } from "@/lib/seo";

export default function Faqs({ faqs, lead }) {
  if (!faqs.length) return null;
  return (
    <section className="section section--alt" id="faqs">
      <div className="container">
        <div className="section-head center reveal">
          <h2 className="h-section">Questions guests ask</h2>
          {lead && <p className="lead">{lead}</p>}
        </div>
        <div className="faqs">
          {faqs.map((f, i) => (
            <details className="faq reveal" key={f.q} open={i === 0} name="faqs">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd data={faqLd(faqs)} />
    </section>
  );
}
