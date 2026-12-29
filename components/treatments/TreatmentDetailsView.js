import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  CheckCircle2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { WHATSAPP_URL, buildTreatmentFaqs } from "@/data/treatmentsData";

export function CategoryView({ category }) {
  const faqs = buildTreatmentFaqs(category.name, category.name);

  return (
    <main className="w-full overflow-x-clip bg-[#faf8f3] text-[#20231c]">
      <section className="relative min-h-[50vh] flex items-center justify-center text-center text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url('${category.heroImage}')` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(20,25,18,0.55) 0%, rgba(20,25,18,0.78) 100%)",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-24">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.28em] text-[#c5d1c2] mb-3">
            Treatments · {category.name}
          </span>
          <h1 className="font-serif text-[clamp(2.6rem,5.5vw,4.3rem)] leading-[1.1] text-white mb-3">
            {category.name}
          </h1>
          <p className="text-[#ece9e1] text-base md:text-lg max-w-2xl mx-auto">
            {category.tagline}
          </p>
          <nav
            aria-label="Breadcrumb"
            className="mt-5 inline-flex items-center gap-2 text-xs md:text-sm text-white/80"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-[#c5d1c2]">/</span>
            <Link
              href="/treatments"
              className="hover:text-white transition-colors"
            >
              Treatments
            </Link>
            <span className="text-[#c5d1c2]">/</span>
            <span className="text-white font-medium">{category.name}</span>
          </nav>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#6d7c6a] mb-2">
              <Sparkles size={14} />
              <span>Overview</span>
            </span>
            <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.7rem)] text-[#20231c] mb-3">
              {category.name} at Ukroots
            </h2>
            <p className="text-[#4f5c4e] leading-relaxed">{category.summary}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.items.map((item, idx) => (
              <article
                key={item.slug}
                className="rounded-2xl bg-white border border-[#e3ddd0] p-6 flex flex-col justify-between shadow-[0_6px_24px_-14px_rgba(32,39,31,0.18)] hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#6d7c6a] mb-2">
                    0{idx + 1} · {item.subtitle}
                  </span>
                  <h3 className="font-serif text-2xl text-[#20231c] mb-2">
                    <Link
                      href={`/${item.slug}`}
                      className="hover:text-[#55624f] transition-colors"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-[#4f5c4e] leading-relaxed mb-4">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#6d7c6a]/12 px-3 py-1 text-[11px] font-medium text-[#55624f]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#e3ddd0] flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#6b6f66]">
                    <Clock size={13} className="text-[#6d7c6a]" />
                    {item.duration}
                  </span>
                  <Link
                    href={`/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#55624f] hover:text-[#20231c]"
                  >
                    <span>Learn More</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="max-w-3xl mx-auto mt-16 pt-12 border-t border-[#e3ddd0] space-y-3">
            <h3 className="font-serif text-2xl text-[#20231c] mb-4">
              Frequently Asked Questions
            </h3>
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="rounded-xl border border-[#e3ddd0] bg-white p-4"
              >
                <summary className="cursor-pointer font-semibold text-sm md:text-base text-[#20231c]">
                  {faq.q}
                </summary>
                <p className="mt-2.5 text-sm text-[#4f5c4e] leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#6d7c6a] hover:bg-[#55624f] text-white px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.05em] transition-colors"
            >
              <MessageCircle size={16} />
              <span>Book Now</span>
            </a>
            <Link
              href="/treatments"
              className="inline-flex items-center gap-2 rounded-full border border-[#6d7c6a] text-[#55624f] hover:bg-[#6d7c6a] hover:text-white px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.05em] transition-colors"
            >
              <ArrowLeft size={15} />
              <span>All Treatments</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export function TreatmentDetailView({ category, item }) {
  const faqs = buildTreatmentFaqs(item.title, category.name);
  const siblings = category.items.filter((s) => s.slug !== item.slug);

  return (
    <main className="w-full overflow-x-clip bg-[#faf8f3] text-[#20231c]">
      <section className="relative min-h-[50vh] flex items-center justify-center text-center text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url('${category.heroImage}')` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(20,25,18,0.55) 0%, rgba(20,25,18,0.8) 100%)",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-24">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.28em] text-[#c5d1c2] mb-3">
            Treatments · {category.name}
          </span>
          <h1 className="font-serif text-[clamp(2.5rem,5.2vw,4.2rem)] leading-[1.1] text-white mb-3">
            {item.title}
          </h1>
          <p className="text-[#ece9e1] text-base md:text-lg max-w-2xl mx-auto">
            {item.subtitle}
          </p>
          <nav
            aria-label="Breadcrumb"
            className="mt-5 inline-flex flex-wrap items-center justify-center gap-2 text-xs md:text-sm text-white/80"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-[#c5d1c2]">/</span>
            <Link
              href={`/${category.slug}`}
              className="hover:text-white transition-colors"
            >
              {category.name}
            </Link>
            <span className="text-[#c5d1c2]">/</span>
            <span className="text-white font-medium">{item.title}</span>
          </nav>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#6d7c6a]/12 px-3.5 py-1 text-xs font-semibold text-[#55624f]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h2 className="font-serif text-[clamp(1.8rem,3vw,2.5rem)] text-[#20231c]">
              About {item.title}
            </h2>
            <p className="text-base md:text-lg text-[#3c463b] leading-relaxed">
              {item.description}
            </p>
            <p className="text-[#4f5c4e] leading-relaxed">{item.overview}</p>

            <div className="rounded-2xl bg-white border border-[#e3ddd0] p-6 space-y-3">
              <h3 className="font-serif text-xl text-[#20231c]">
                Key Highlights &amp; Benefits
              </h3>
              <ul className="space-y-2.5 m-0 p-0 list-none">
                {item.benefits.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2.5 text-sm text-[#20231c]"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-[#6d7c6a] shrink-0 mt-0.5"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 space-y-3">
              <h3 className="font-serif text-2xl text-[#20231c]">
                Frequently Asked Questions
              </h3>
              {faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="rounded-xl border border-[#e3ddd0] bg-white p-4"
                >
                  <summary className="cursor-pointer font-semibold text-sm md:text-base text-[#20231c]">
                    {faq.q}
                  </summary>
                  <p className="mt-2.5 text-sm text-[#4f5c4e] leading-relaxed">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>

          <aside className="rounded-2xl bg-white border border-[#e3ddd0] p-6 space-y-5 shadow-[0_8px_24px_-14px_rgba(32,39,31,0.2)]">
            <h3 className="font-serif text-xl text-[#20231c] pb-3 border-b border-[#e3ddd0]">
              Session Details
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#6b6f66]">Discipline</span>
                <span className="font-semibold text-[#20231c]">
                  {category.name}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#6b6f66]">Typical Duration</span>
                <span className="font-semibold text-[#20231c]">
                  {item.duration}
                </span>
              </div>
              <div>
                <span className="block text-[#6b6f66] mb-1">Ideal For</span>
                <p className="font-medium text-[#20231c] m-0">{item.bestFor}</p>
              </div>
            </div>

            <div className="pt-2 space-y-2.5">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#6d7c6a] hover:bg-[#55624f] text-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.06em] transition-colors"
              >
                <MessageCircle size={15} />
                <span>Book Session</span>
              </a>
              <Link
                href={`/${category.slug}`}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#e3ddd0] bg-[#faf8f3] hover:bg-[#f1ede3] text-[#20231c] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] transition-colors"
              >
                <span>All {category.name}</span>
              </Link>
            </div>
          </aside>
        </div>

        {siblings.length > 0 && (
          <div className="max-w-[1200px] mx-auto px-6 mt-14 pt-10 border-t border-[#e3ddd0]">
            <h3 className="font-serif text-xl text-[#20231c] mb-4">
              More in {category.name}
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {siblings.map((sib) => (
                <Link
                  key={sib.slug}
                  href={`/${sib.slug}`}
                  className="rounded-full bg-white border border-[#e3ddd0] px-4 py-2 text-xs font-medium text-[#20231c] hover:bg-[#6d7c6a] hover:text-white hover:border-[#6d7c6a] transition-colors"
                >
                  {sib.title}
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
