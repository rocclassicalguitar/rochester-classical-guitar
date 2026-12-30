import type { Metadata } from "next";
import Link from "next/link";
import { programs, site } from "@/data/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <section className="section page-section narrow">
      <p className="eyebrow">About</p>
      <h1>A home for classical guitar in Rochester.</h1>
      <p className="lede">{site.description}</p>
      <p>
        TODO: Add the society&apos;s history, mission, board, teachers, and
        partner organizations here. A short story about why the society exists
        will help new visitors understand how to get involved.
      </p>

      <div className="grid">
        {programs.map((program) => (
          <article className="card" key={program.title}>
            <h2>{program.title}</h2>
            <p>{program.description}</p>
          </article>
        ))}
      </div>

      <p>
        Interested in performing, volunteering, or sponsoring an event?{" "}
        <Link className="text-link" href="/contact">
          Contact us →
        </Link>
      </p>
    </section>
  );
}
