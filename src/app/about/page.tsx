import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About | Community Fridge Cleveland",
  description:
    "Learn how Community Fridge Cleveland started, our mission of mutual aid, and how community fridges work to fight food insecurity in Cleveland neighborhoods.",
};

/* 
   SVG icon helpers (inline so we stay zero-dep)
    */

function LeafIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89-.82M6.5 12.5C10 8 13.5 5.5 21 3c0 7-3 11-7.5 14.5" />
    </svg>
  );
}

function HeartIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

function HandsIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1M14 7V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v4M10 8V2a2 2 0 0 0-2-2a2 2 0 0 0-2 2v9" />
      <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8H9a8 8 0 0 1-5-1.8" />
      <path d="M6 15a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
    </svg>
  );
}

function PeopleIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

/* 
   Data
    */

const values = [
  {
    icon: LeafIcon,
    title: "Food is a right.",
    description:
      "Access to nutritious food should never depend on income, documentation, or circumstance. We believe every person in Cleveland deserves to eat well.",
  },
  {
    icon: HeartIcon,
    title: "Dignity isn't optional.",
    description:
      "No sign-ups. No proof of need. No judgment. Our fridges are open to everyone because dignity is non-negotiable.",
  },
  {
    icon: HandsIcon,
    title: "Mutual aid, not charity.",
    description:
      "We're neighbors helping neighbors, not saviors rescuing the less fortunate. Everyone has something to give, and everyone deserves to receive.",
  },
  {
    icon: PeopleIcon,
    title: "Trust the community.",
    description:
      "When you remove barriers and give people agency, they show up. Our fridges are cared for by the same communities they serve.",
  },
];

const howItWorks = [
  {
    heading: "What goes in",
    body: "Fresh produce, dairy, eggs, meat, bread, prepared meals, canned goods, toiletries, diapers, and other household essentials. If you'd feed it to your family, it belongs in the fridge.",
  },
  {
    heading: "Who stocks them",
    body: "Everyone. Neighbors dropping off extra groceries, restaurants donating surplus, urban farms sharing their harvest, and volunteers doing regular supply runs.",
  },
  {
    heading: "Food safety",
    body: "Trained volunteers check fridges daily. We monitor temperatures, rotate stock, and remove anything past its prime. Every fridge follows strict food safety protocols.",
  },
  {
    heading: "Who can take",
    body: "Anyone. That's the whole point. No questions asked, no forms to fill out, no means testing. Take what you need, leave what you can.",
  },
];

const faqs = [
  {
    question: "Is Community Fridge Cleveland a registered nonprofit?",
    answer:
      "Yes. Community Fridge Cleveland is a registered 501(c)(3) nonprofit organization. All donations are tax-deductible to the extent allowed by law.",
  },
  {
    question: "Do I need to prove I'm in need to take food?",
    answer:
      "Absolutely not. Community fridges operate on a simple principle: take what you need, leave what you can. There are no applications, no income verification, and no questions asked. Everyone is welcome.",
  },
  {
    question: "How do you keep the food safe?",
    answer:
      "Each fridge is checked by trained volunteers at least once daily. We monitor temperatures, inspect all items, and remove anything that doesn't meet our safety standards. Our volunteers follow ServSafe guidelines and we maintain detailed cleaning and inspection logs.",
  },
  {
    question: "Can I put cooked food in the fridge?",
    answer:
      "Yes! Prepared meals are welcome as long as they're properly sealed, labeled with the date, and contain a list of major allergens. We ask that hot food be cooled before placing it in the fridge.",
  },
  {
    question: "How can my restaurant or business donate?",
    answer:
      "We love partnering with local businesses. You can schedule regular surplus pickups, drop off directly to any fridge location, or sponsor a fridge in your neighborhood. Reach out through our Get Involved page and we'll set everything up.",
  },
  {
    question: "Where does the funding come from?",
    answer:
      "We're funded by a mix of individual donations, local grants, business sponsorships, and fundraising events. We keep our overhead extremely low  most funds go directly toward fridge maintenance, food purchases, and expanding to new locations.",
  },
];

/* 
   Page
    */

export default function AboutPage() {
  return (
    <main>
      {/*  1. HERO  */}
      <section className="relative flex items-center justify-center min-h-[60vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1920&q=80"
          alt="Community members sharing food"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        <div className="relative z-10 mx-auto max-w-3xl px-6 py-28 text-center text-white">
          <h1 className="font-heading text-4xl leading-tight font-bold tracking-tight sm:text-5xl md:text-6xl">
            A fridge on a sidewalk changed everything.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
            What started as one refrigerator on a Cleveland sidewalk became a
            citywide movement to make sure no neighbor goes hungry.
          </p>
        </div>
      </section>

      {/*  2. ORIGIN STORY  */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)]">
            <Image
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80"
              alt="Volunteers working together"
              fill
              className="object-cover"
            />
          </div>

          {/* Text */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-amber">
              Our Story
            </p>
            <h2 className="font-heading mt-3 text-3xl font-bold leading-snug text-text-dark sm:text-4xl">
              From one fridge to a movement
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-text-medium sm:text-lg">
              <p>
                In the summer of 2020, Alex Quandt noticed something that
                bothered her: grocery stores full of food, and neighbors who
                couldn&apos;t afford to shop in them. The pandemic had ripped the
                safety net wide open, and Cleveland&apos;s existing food banks were
                overwhelmed.
              </p>
              <p>
                So Alex did something simple. She put a refrigerator on a
                sidewalk in the Detroit Shoreway neighborhood, stocked it with
                groceries, and taped a sign to the door:{" "}
                <em className="font-medium text-text-dark">
                  &ldquo;Take what you need. Leave what you can.&rdquo;
                </em>
              </p>
              <p>
                Within days, neighbors were stopping by  not just to take, but
                to give. A restaurant owner dropped off leftover soups. A
                grandmother brought homemade tamales. A kid on a bike left a bag
                of apples. The fridge became a gathering point, a quiet act of
                solidarity.
              </p>
              <p>
                What started as one fridge grew to five, then ten. Today,
                Community Fridge Cleveland operates across multiple
                neighborhoods, led by Reagan Ashby and a passionate team of
                volunteers who believe that food is a right  not a privilege.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/*  3. MISSION & VALUES  */}
      <section className="bg-bg-cream py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-amber">
              What We Believe
            </p>
            <h2 className="font-heading mt-3 text-3xl font-bold leading-snug text-text-dark sm:text-4xl">
              Our mission &amp; values
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-text-medium">
              Everything we do comes back to four core beliefs. They guide every
              fridge we place, every partnership we build, and every decision we
              make.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-[var(--radius-card)] bg-white p-8 shadow-sm"
              >
                <v.icon className="h-8 w-8 text-green-primary" />
                <h3 className="font-heading mt-5 text-xl font-bold text-text-dark">
                  {v.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-text-medium">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/*  4. HOW COMMUNITY FRIDGES WORK  */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-amber">
              How It Works
            </p>
            <h2 className="font-heading mt-3 text-3xl font-bold leading-snug text-text-dark sm:text-4xl">
              How community fridges work
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-text-medium">
              It&apos;s simpler than you think. A fridge, a community, and a shared
              belief that no one should go hungry.
            </p>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((item, i) => (
              <div key={item.heading} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-primary text-lg font-bold text-white">
                  {i + 1}
                </div>
                <h3 className="font-heading mt-5 text-lg font-bold text-text-dark">
                  {item.heading}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-text-medium">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/*  5. FAQ ACCORDION  */}
      <section className="bg-bg-cream py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-amber">
              FAQ
            </p>
            <h2 className="font-heading mt-3 text-3xl font-bold leading-snug text-text-dark sm:text-4xl">
              Frequently asked questions
            </h2>
          </div>

          <div className="mt-14 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-[var(--radius-card)] bg-white shadow-sm"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left text-lg font-semibold text-text-dark transition-colors hover:text-green-primary [&::-webkit-details-marker]:hidden list-none">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-2xl leading-none text-text-medium transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="px-6 pb-6 text-base leading-relaxed text-text-medium">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/*  6. CTA BANNER  */}
      <section className="bg-green-primary py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-heading text-3xl font-bold leading-snug text-white sm:text-4xl">
            Want to be part of this?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-white/80">
            Whether you have time, food, funding, or just a fridge-sized spot in
            your neighborhood  there&apos;s a place for you.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="/get-involved"
              className="inline-flex h-12 items-center justify-center rounded-[var(--radius-button)] bg-white px-8 text-base font-semibold text-green-primary transition-opacity hover:opacity-90"
            >
              Get Involved
            </a>
            <a
              href="/locations"
              className="inline-flex h-12 items-center justify-center rounded-[var(--radius-button)] border-2 border-white px-8 text-base font-semibold text-white transition-opacity hover:opacity-80"
            >
              Find a Fridge
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
