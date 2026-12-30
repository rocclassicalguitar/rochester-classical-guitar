import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { isSanityConfigured } from "@/sanity/env";

export const dynamic = "force-static";
export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <section className="section page-section narrow">
        <p className="eyebrow">Sanity Studio</p>
        <h1>Almost there.</h1>
        <p className="lede">
          Sanity is integrated into this site, but no Sanity project is
          connected yet.
        </p>
        <ol>
          <li>
            Create a project at{" "}
            <a className="text-link" href="https://www.sanity.io/manage">
              sanity.io/manage
            </a>{" "}
            with a dataset named <code>production</code>.
          </li>
          <li>
            Set <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> to your project ID
            (and <code>NEXT_PUBLIC_SANITY_DATASET=production</code>) in{" "}
            <code>.env.local</code> locally and in your Vercel project&apos;s
            environment variables.
          </li>
          <li>
            In your Sanity project&apos;s API settings, add this site&apos;s
            origin (and <code>http://localhost:3000</code> for local
            development) to the CORS origins, with credentials allowed.
          </li>
          <li>Redeploy, then reload this page to sign in to the Studio.</li>
        </ol>
      </section>
    );
  }

  return <NextStudio config={config} />;
}
