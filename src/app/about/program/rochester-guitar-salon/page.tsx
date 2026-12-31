import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Rochester Guitar Salon" };

export default function RochesterGuitarSalonPage() {
  return (
    <section className="section page-section narrow">
      <p className="eyebrow">Program</p>
      <h1>Rochester Guitar Salon</h1>
      <p className="lede">
        A welcoming, low-pressure place to try repertoire in front of
        supportive listeners.
      </p>
      <p>
        TODO: Add details about the Rochester Guitar Salon here — when it
        meets, where, and how to sign up to play or listen.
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
