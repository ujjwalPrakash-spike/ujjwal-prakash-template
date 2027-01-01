// Contact page with the existing validated demonstration form and an honest editorial context panel.
import { Suspense } from "react";
import { ContactHero } from "./ContactHero";
import { ContactForm } from "./ContactForm";
import { ContactDetails } from "./ContactDetails";
import { ContactFaq } from "./ContactFaq";

export function ContactPage() {
  return (
    <div className="relative w-full bg-neutral-950 text-white">
      <ContactHero />
      <section id="contact-form" aria-label="Contact form" className="max-w-[1600px] mx-auto px-[var(--nav-inset)] pb-24 md:pb-36 scroll-mt-[var(--nav-h)]">
        <div className="grid grid-cols-1 lg:grid-cols-[7fr_5fr] gap-12 lg:gap-24 items-start border-t border-white/15 pt-10">
          <Suspense fallback={<p className="text-white/70">Loading contact form…</p>}>
            <ContactForm />
          </Suspense>
          <ContactDetails />
        </div>
      </section>
      <ContactFaq />
    </div>
  );
}

export default ContactPage;
