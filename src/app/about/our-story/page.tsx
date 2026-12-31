import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Our Story" };

export default function OurStoryPage() {
  return (
    <section className="section page-section narrow">
      <p className="eyebrow">About</p>
      <h1>Our Story</h1>
      <p className="lede">{site.description}</p>
      <p>
        TODO: Add the society&apos;s history, mission, board, teachers, and
        partner organizations here. A short story about why the society exists
        will help new visitors understand how to get involved.
      </p>
      <p>
        Interested in performing, volunteering, or sponsoring an event?{" "}
        <Link className="text-link" href="/contact">
          Contact us →
        </Link>
      </p>
    </section>
  );
}
