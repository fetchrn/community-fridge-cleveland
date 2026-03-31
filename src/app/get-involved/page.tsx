import type { Metadata } from "next";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Section from "@/components/shared/Section";
import Button from "@/components/shared/Button";
import { DONATE_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Get Involved | Community Fridge Cleveland",
  description:
    "Donate, volunteer, or partner with Community Fridge Cleveland. Every action matters.",
};

/*  Icon Components  */

function HeartIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-8 w-8"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function HandsIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-8 w-8"
    >
      <path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
      <path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" />
      <path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" />
      <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 16" />
    </svg>
  );
}

function BuildingIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-8 w-8"
    >
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
      <path d="M10 6h4" />
      <path d="M10 10h4" />
      <path d="M10 14h4" />
      <path d="M10 18h4" />
    </svg>
  );
}

/*  Impact Card  */

function ImpactAmount({
  amount,
  description,
}: {
  amount: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <span className="font-heading text-2xl md:text-3xl font-bold text-green-primary">
        {amount}
      </span>
      <p className="text-text-medium text-sm md:text-base leading-relaxed pt-1">
        {description}
      </p>
    </div>
  );
}

/*  Path Card  */

function PathCard({
  icon,
  title,
  borderColor,
  bullets,
  ctaLabel,
  ctaHref,
}: {
  icon: React.ReactNode;
  title: string;
  borderColor: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
}) {
  return (
    <div
      className={`bg-white rounded-[20px] p-8 flex flex-col gap-5 shadow-sm border-t-4 ${borderColor}`}
    >
      <div className="text-green-primary">{icon}</div>
      <h3 className="font-heading text-2xl font-bold text-text-dark">
        {title}
      </h3>
      <ul className="space-y-2 text-text-medium text-sm leading-relaxed flex-1">
        {bullets.map((b) => (
          <li key={b} className="flex items-start gap-2">
            <span className="text-green-primary mt-1 shrink-0">&#10003;</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <Button variant="primary" size="md" href={ctaHref}>
        {ctaLabel}
      </Button>
    </div>
  );
}

/*  Page  */

export default function GetInvolvedPage() {
  return (
    <>
      <Navbar />
      <main>
        {/*  Hero  */}
        <section className="relative bg-gradient-to-br from-green-dark via-green-primary to-green-light pt-32 pb-20 md:pt-40 md:pb-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 text-center">
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
              You don&rsquo;t need a plan.
              <br />
              You just need to start.
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-white/80 leading-relaxed">
              Whether you give money, give time, or give a fridge a home &mdash;
              you&rsquo;re part of something real.
            </p>
          </div>
        </section>

        {/*  Three Paths  */}
        <Section className="-mt-10 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <PathCard
              icon={<HeartIcon />}
              title="Donate"
              borderColor="border-t-amber"
              bullets={[
                "Fund fresh food for neighbors in need",
                "Cover fridge maintenance and power costs",
                "Help us open new fridge locations",
                "Every dollar goes directly to the cause",
              ]}
              ctaLabel="Donate Now"
              ctaHref="#donate"
            />
            <PathCard
              icon={<HandsIcon />}
              title="Volunteer"
              borderColor="border-t-green-primary"
              bullets={[
                "Stock and clean fridges weekly",
                "Organize neighborhood food drives",
                "Help with social media and outreach",
                "No experience necessary  just show up",
              ]}
              ctaLabel="Start Volunteering"
              ctaHref="#volunteer"
            />
            <PathCard
              icon={<BuildingIcon />}
              title="Partner"
              borderColor="border-t-[#F2C14E]"
              bullets={[
                "Host a fridge at your business or church",
                "Sponsor fridge supplies and maintenance",
                "Connect us to surplus food sources",
                "Co-brand community events with us",
              ]}
              ctaLabel="Become a Partner"
              ctaHref="/contact"
            />
          </div>
        </Section>

        {/*  Donate Details  */}
        <Section id="donate" bg="bg-bg-linen">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left: How to Donate */}
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-amber mb-3">
                Donate
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-text-dark leading-tight">
                Every dollar feeds real people.
              </h2>
              <p className="mt-4 text-text-medium leading-relaxed">
                We&rsquo;re not a 501(c)(3). We&rsquo;re neighbors who buy
                groceries for a fridge that anyone can use. Your money goes to
                food, cleaning supplies, and keeping the fridge running. That&rsquo;s
                it.
              </p>

              <div className="mt-8 space-y-4">
                <div className="bg-white rounded-2xl p-5 flex items-center gap-4">
                  <span className="bg-green-primary/10 text-green-primary rounded-xl p-3 font-heading font-bold text-lg">
                    V
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-text-medium">
                      Venmo
                    </p>
                    <p className="font-semibold text-text-dark text-lg">
                      {DONATE_INFO.venmo}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 flex items-center gap-4">
                  <span className="bg-amber/10 text-amber rounded-xl p-3 font-heading font-bold text-lg">
                    P
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-text-medium">
                      PayPal
                    </p>
                    <p className="font-semibold text-text-dark text-lg break-all">
                      {DONATE_INFO.paypal}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Impact Amounts */}
            <div className="bg-white rounded-[20px] p-8 md:p-10 shadow-sm">
              <h3 className="font-heading text-2xl font-bold text-text-dark mb-8">
                What your donation does
              </h3>
              <div className="space-y-6">
                <ImpactAmount
                  amount="$5"
                  description="Buys a gallon of milk and a loaf of bread for a family."
                />
                <ImpactAmount
                  amount="$20"
                  description="Stocks the fridge with fresh produce for a full day."
                />
                <ImpactAmount
                  amount="$50"
                  description="Covers a week of food, cleaning supplies, and power costs."
                />
              </div>
            </div>
          </div>
        </Section>

        {/*  Volunteer Details  */}
        <Section id="volunteer">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-green-primary mb-3">
              Volunteer
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-text-dark leading-tight">
              Show up. That&rsquo;s the whole requirement.
            </h2>
            <p className="mt-4 text-text-medium leading-relaxed max-w-xl mx-auto">
              We&rsquo;re not looking for perfect. We&rsquo;re looking for
              present. If you can carry a bag of groceries, wipe down a shelf,
              or tell a friend &mdash; you&rsquo;re already qualified.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 max-w-4xl mx-auto">
            {/* What you need */}
            <div className="bg-white rounded-[20px] p-8 shadow-sm">
              <h3 className="font-heading text-xl font-bold text-green-primary mb-5">
                What you need
              </h3>
              <ul className="space-y-3 text-text-medium leading-relaxed">
                {[
                  "A willingness to show up",
                  "About 1-2 hours per week",
                  "A way to get to the fridge location",
                  "A good attitude (seriously, that's it)",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="text-green-primary mt-0.5 shrink-0">
                      &#10003;
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What you DON'T need */}
            <div className="bg-white rounded-[20px] p-8 shadow-sm">
              <h3 className="font-heading text-xl font-bold text-amber mb-5">
                What you don&rsquo;t need
              </h3>
              <ul className="space-y-3 text-text-medium leading-relaxed">
                {[
                  "Any prior experience",
                  "A food handler's license",
                  "To commit to a regular schedule",
                  "To be part of an organization",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="text-amber mt-0.5 shrink-0">&#10007;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="text-center mt-10">
            <Button variant="primary" size="lg" href="/contact">
              Sign Up to Volunteer
            </Button>
          </div>
        </Section>

        {/*  Closing CTA  */}
        <Section bg="bg-bg-linen">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-text-dark leading-tight">
              Every single action matters.
            </h2>
            <p className="mt-6 text-text-medium leading-relaxed text-lg">
              A community fridge isn&rsquo;t built by one person with a big
              budget. It&rsquo;s built by dozens of people doing small things
              &mdash; dropping off leftover soup, wiping down a shelf on the way
              to work, Venmoing $5 on payday. You don&rsquo;t need to save the
              world. You just need to feed your neighbor.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="secondary" size="lg" href="#donate">
                Donate
              </Button>
              <Button variant="primary" size="lg" href="#volunteer">
                Volunteer
              </Button>
              <Button variant="outline" size="lg" href="/contact">
                Partner With Us
              </Button>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
