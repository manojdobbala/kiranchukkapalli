import Link from "next/link";

export default function NotFound() {
  return (
    <article className="band">
      <div className="wrap page-intro">
        <p className="kicker">Missing</p>
        <h1>This page is not here.</h1>
        <Link className="btn" href="/">
          Back to the beginning
        </Link>
      </div>
    </article>
  );
}
