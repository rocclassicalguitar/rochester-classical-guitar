import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="section page-section narrow">
      <p className="eyebrow">Contact</p>
      <h1>Join us, play for us, or just say hello.</h1>
      <p className="lede">
        Questions about membership, performing at a salon, lessons, tickets,
        or sponsorship? Send us a note.
      </p>

      <div className="card contact-card">
        <h2>Email</h2>
        <p>
          <a className="text-link" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </p>
        <p className="muted">
          TODO: Replace the placeholder email and social links in{" "}
          <code>src/data/site.ts</code>. A contact form can be added later with
          a service such as Formspree, Resend, or your mailing-list provider.
        </p>
      </div>

      <div className="hero-actions">
        <a className="button button-secondary" href={site.instagramUrl}>
          Instagram
        </a>
        <a className="button button-secondary" href={site.facebookUrl}>
          Facebook
        </a>
      </div>
    </section>
  );
}
