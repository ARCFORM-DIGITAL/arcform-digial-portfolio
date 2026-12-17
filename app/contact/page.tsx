import type { Metadata } from "next";
import Link from "next/link";
import ContactEnquiryForm from "@/components/contact-enquiry-form";

export const metadata: Metadata = {
  title: "Contact ARCFORM DIGITAL",
  description:
    "Tell ARCFORM DIGITAL about your website, design, e-commerce, maintenance, or IT solutions enquiry.",
};

export default function ContactPage() {
  return (
    <div className="contact-page">
      <a className="contact-skip-link" href="#contact-main">Skip to contact form</a>
      <header className="contact-header">
        <Link aria-label="ARCFORM DIGITAL home" className="contact-brand" href="/">
          <span aria-hidden="true" className="contact-brand__mark">
            <svg viewBox="0 0 36 36" focusable="false">
              <path d="M6 28 17.5 7h1L30 28M11 19h14" />
            </svg>
          </span>
          <span className="contact-brand__wordmark">
            <strong>ARCFORM</strong>
            <small>DIGITAL</small>
          </span>
        </Link>
        <Link className="contact-header__back" href="/">
          <span aria-hidden="true">←</span> Back to portfolio
        </Link>
      </header>

      <main className="contact-main" id="contact-main">
        <section aria-labelledby="contact-title" className="contact-layout">
          <div className="contact-intro">
            <p className="contact-eyebrow">
              <span aria-hidden="true" />
              Start a conversation
            </p>
            <h1 id="contact-title">Let&apos;s build something together.</h1>
            <p className="contact-intro__supporting">
              Tell us a little about your project and what you&apos;re looking to achieve.
              We&apos;ll be in touch.
            </p>
            <div className="contact-intro__note">
              <span aria-hidden="true">A</span>
              <p>
                Thoughtful websites and digital solutions, built around your goals.
              </p>
            </div>
          </div>

          <div className="contact-panel">
            <div className="contact-panel__heading">
              <p className="contact-panel__eyebrow">Project enquiry</p>
              <h2>Tell us what you have in mind.</h2>
              <p>Fields marked <span aria-hidden="true">*</span> are required.</p>
            </div>
            <ContactEnquiryForm />
          </div>
        </section>
      </main>

      <footer className="contact-footer">
        <Link href="/" aria-label="ARCFORM DIGITAL home">ARCFORM DIGITAL</Link>
        <span>Web development · Digital solutions</span>
        <Link href="/#projects">Explore our work <span aria-hidden="true">↗</span></Link>
      </footer>
    </div>
  );
}
