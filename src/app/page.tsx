import Link from "next/link";
import { site } from "@/data/site";
import { getHeroContent } from "@/sanity/lib/siteSettings";

export const revalidate = 60;

export default async function HomePage() {
  const hero = await getHeroContent();
  return (
    <section className="hero">
      <div className="hero-copy">
        <h1>{hero.headline || "Music for six strings, shared in good company."}</h1>
        <p className="lede">{hero.description || site.description}</p>
        <div className="hero-actions">
          <Link className="button" href={hero.primaryButtonUrl || "/events"}>
            {hero.primaryButtonLabel || "See upcoming events"}
          </Link>
          <Link
            className="button button-secondary"
            href={hero.secondaryButtonUrl || "/about/our-story"}
          >
            {hero.secondaryButtonLabel || "About the society"}
          </Link>
        </div>
      </div>

      {hero.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="hero-image" src={hero.imageUrl} alt="" />
      ) : (
        <div className="soundhole" aria-hidden="true">
          <div className="strings">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      )}
    </section>
  );
}
