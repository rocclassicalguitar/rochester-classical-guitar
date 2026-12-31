import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Concerts and Master Classes",
};

export default function ConcertsAndMasterClassesPage() {
  return (
    <section className="section page-section narrow">
      <p className="eyebrow">Program</p>
      <h1>Concerts and Master Classes</h1>
      <p className="lede">
        Recitals by local, regional, and visiting artists in intimate
        Rochester venues, plus masterclasses and workshops for players at
        every stage.
      </p>
      <p>
        TODO: Add details about concerts and master classes here — featured
        artists, venues, tickets, and how to participate.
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
