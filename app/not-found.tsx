import Link from "next/link";

import { Footer } from "@/components/chrome/footer";

export default function NotFound() {
  return (
    <main id="main" className="view">
      <div className="wrap pv">
        <p className="kicker">
          <i aria-hidden="true" />
          404
        </p>
        <h1 className="ptitle gt">Lost in the dark.</h1>
        <p className="pline">This page isn&apos;t here. The work, the experience and the contact details are.</p>
        <div className="acts pacts">
          <Link className="btn shine" href="/">
            Back to the home page
          </Link>
          <Link className="btn" href="/#work">
            See the work
          </Link>
        </div>
        <Footer />
      </div>
    </main>
  );
}
