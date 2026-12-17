import Link from "next/link";

export default function DemoProjectNotice() {
  return (
    <div className="demo-notice">
      <span className="demo-notice__dot" aria-hidden="true" />
      <span>
        Fictional demonstration by <strong>ARCFORM DIGITAL</strong>
      </span>
      <Link href="/#projects">Return to portfolio <span aria-hidden="true">↗</span></Link>
    </div>
  );
}
