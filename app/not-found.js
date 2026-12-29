import Link from "next/link";
import Pic from "@/components/Pic";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="container lost">
      <div>
        <h1>This trail ends here</h1>
        <p className="lead">The page you were looking for has moved or no longer exists.</p>
        <p className="cta__btns"><Link href="/" className="btn btn--primary">Back to home</Link><Link href="/treatments" className="btn btn--outline">See treatments</Link></p>
      </div>
      <div className="lost__pic"><Pic src="/images/hero/hero-himalaya.jpg" alt="" /></div>
    </section>
  );
}
