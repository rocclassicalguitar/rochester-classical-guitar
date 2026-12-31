import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Classical Guitar Night" };

export default function ClassicalGuitarNightPage() {
  return (
    <section className="section page-section narrow">
      <p className="eyebrow">Program</p>
      <h1>Classical Guitar Night</h1>
      <p className="lede">
        An evening devoted to the classical guitar, shared in good company.
      </p>
      <p>
        TODO: Add details about Classical Guitar Night here — when it happens,
        where, who performs, and how to attend or take part.
      </p>
      <p>
        See what&apos;s coming up on the{" "}
        <Link className="text-link" href="/events">
          Calendar →
        </Link>
      </p>
    </section>
  );
}
