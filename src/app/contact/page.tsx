import type { Metadata } from "next";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Section from "@/components/shared/Section";
import Button from "@/components/shared/Button";
import { SOCIAL_LINKS, DONATE_INFO } from "@/lib/constants";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact | Community Fridge Cleveland",
  description:
    "Get in touch with Community Fridge Cleveland. Questions, partnerships, or just say hello.",
};

/*  Icon Components  */

function EmailIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <polyline points="22,4 12,13 2,4" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/*  Contact Info Card  */

function ContactCard({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow group"
    >
      <span className="bg-green-primary/10 text-green-primary rounded-xl p-3 group-hover:bg-green-primary group-hover:text-white transition-colors">
        {icon}
      </span>
      <div>
        <p className="text-xs uppercase tracking-wide text-text-medium">
          {label}
        </p>
        <p className="font-semibold text-text-dark break-all">{value}</p>
      </div>
    </a>
  );
}

/*  FAQ Item  */

const FAQ_DATA = [
  {
    q: "What is a community fridge?",
    a: "A community fridge is a publicly accessible refrigerator where anyone can take food they need or leave food they have. No questions asked, no ID required. It's mutual aid in its simplest form.",
  },
  {
    q: "Who can use the fridge?",
    a: "Everyone. There are no income requirements, no sign-ups, and no paperwork. If you need food, take it. If you have food to share, leave it.",
  },
  {
    q: "What kinds of food can I donate?",
    a: "Fresh produce, sealed packaged foods, prepared meals in sealed containers, dairy, and beverages. Please no expired items, opened packages, or raw meat.",
  },
  {
    q: "How do I volunteer?",
    a: "Just reach out! We need help stocking, cleaning, organizing food drives, and spreading the word. No experience needed. Fill out the form on this page or DM us on Instagram.",
  },
  {
    q: "Are you a 501(c)(3)?",
    a: "Not yet. We're a grassroots collective run by neighbors. Every dollar donated goes directly to food, supplies, and keeping the fridge running.",
  },
  {
    q: "How do I start a fridge in my neighborhood?",
    a: "We'd love to help! You'll need a host location (business, church, community center), a working fridge, and a small volunteer crew. Contact us and we'll walk you through it.",
  },
  {
    q: "Where are the fridges located?",
    a: "Our first fridge is at Root Cafe in Little Rock, AR. We're expanding to new neighborhoods soon. Check our Find a Fridge page for the latest locations.",
  },
  {
    q: "Can businesses partner with you?",
    a: "Absolutely! We work with local businesses for food donations, hosting, sponsorships, and co-branded events. Reach out through this form and we'll set up a conversation.",
  },
];

/*  Page  */

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        {/*  Hero  */}
        <section className="bg-gradient-to-br from-green-dark to-green-primary pt-32 pb-16 md:pt-40 md:pb-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 text-center">
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white">
              Let&rsquo;s talk.
            </h1>
            <p className="mt-4 text-lg text-white/80 max-w-xl mx-auto leading-relaxed">
              Got a question, an idea, or a truck full of produce?
              We&rsquo;d love to hear from you.
            </p>
          </div>
        </section>

        {/*  Contact Form + Info  */}
        <Section className="-mt-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Left: Form (3 cols) */}
            <div className="lg:col-span-3 bg-white rounded-[20px] p-8 md:p-10 shadow-sm">
              <h2 className="font-heading text-2xl font-bold text-text-dark mb-6">
                Send us a message
              </h2>
              <ContactForm />
            </div>

            {/* Right: Contact cards (2 cols) */}
            <div className="lg:col-span-2 space-y-4">
              <ContactCard
                icon={<EmailIcon />}
                label="Email"
                value="clecommunityfridge@gmail.com"
                href={SOCIAL_LINKS.email}
              />
              <ContactCard
                icon={<InstagramIcon />}
                label="Instagram"
                value="@communityfridgecle"
                href={SOCIAL_LINKS.instagram}
              />
              <ContactCard
                icon={
                  <span className="font-heading font-bold text-lg leading-none">
                    V
                  </span>
                }
                label="Venmo"
                value={DONATE_INFO.venmo}
                href="https://venmo.com/communityfridgecle"
              />
              <ContactCard
                icon={
                  <span className="font-heading font-bold text-lg leading-none">
                    P
                  </span>
                }
                label="PayPal"
                value={DONATE_INFO.paypal}
                href="https://paypal.me/communityfridgecle"
              />

              {/* Office hours note */}
              <div className="bg-bg-linen rounded-2xl p-6 mt-4">
                <p className="text-sm font-semibold text-text-dark mb-1">
                  Response time
                </p>
                <p className="text-sm text-text-medium leading-relaxed">
                  We&rsquo;re volunteers, not a call center. We typically respond
                  within 24&ndash;48 hours. For urgent fridge issues, DM us on
                  Instagram &mdash; that&rsquo;s our fastest channel.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/*  FAQ Section  */}
        <Section bg="bg-bg-linen">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-sm font-semibold uppercase tracking-wider text-green-primary mb-3">
                FAQ
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-text-dark">
                Common questions
              </h2>
            </div>

            <div className="space-y-3">
              {FAQ_DATA.map((item) => (
                <details
                  key={item.q}
                  className="group bg-white rounded-2xl shadow-sm"
                >
                  <summary className="flex items-center justify-between cursor-pointer p-6 font-semibold text-text-dark hover:text-green-primary transition-colors list-none">
                    <span>{item.q}</span>
                    <span className="ml-4 shrink-0 text-text-medium group-open:rotate-45 transition-transform duration-200 text-xl leading-none">
                      +
                    </span>
                  </summary>
                  <div className="px-6 pb-6 -mt-1">
                    <p className="text-text-medium leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </Section>

        {/*  Bottom CTA  */}
        <Section>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-text-dark leading-tight">
              Ready to make a difference?
            </h2>
            <p className="mt-4 text-text-medium leading-relaxed text-lg">
              It doesn&rsquo;t take much. A few dollars, a few hours, or just
              spreading the word &mdash; it all adds up.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="secondary" size="lg" href="/get-involved#donate">
                Donate
              </Button>
              <Button variant="primary" size="lg" href="/find-a-fridge">
                Find a Fridge
              </Button>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
