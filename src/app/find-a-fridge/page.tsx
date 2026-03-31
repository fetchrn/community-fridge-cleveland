import type { Metadata } from "next";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Section from "@/components/shared/Section";
import Button from "@/components/shared/Button";
import { fridgePreview } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Find a Fridge | Community Fridge Cleveland",
  description:
    "Find a community fridge near you. Free food, 24/7, no questions asked.",
};

/*  Icon Components  */

function MapPinIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function DirectionsIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <polygon points="3 11 22 2 13 21 11 13 3 11" />
    </svg>
  );
}

/*  Fridge data  */

const FRIDGE_FEATURES = [
  "Fresh produce daily",
  "Prepared meals",
  "Pantry staples",
  "Accessible 24/7",
];

const FRIDGE_LAT = 41.4847;
const FRIDGE_LNG = -81.7982;

const COMING_SOON_LOCATIONS = [
  {
    name: "Larchmere",
    neighborhood: "Larchmere Boulevard",
    status: "Scouting locations",
  },
  {
    name: "Collinwood",
    neighborhood: "Waterloo Arts District",
    status: "Looking for hosts",
  },
  {
    name: "Ohio City",
    neighborhood: "West 25th Street",
    status: "Planning phase",
  },
];

/*  Page  */

export default function FindAFridgePage() {
  return (
    <>
      <Navbar />
      <main>
        {/*  Hero  */}
        <section className="bg-gradient-to-br from-green-dark to-green-primary pt-32 pb-16 md:pt-40 md:pb-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 text-center">
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white">
              Find free food near you.
            </h1>
            <p className="mt-4 text-lg text-white/80 max-w-xl mx-auto leading-relaxed">
              Our community fridges are open 24/7. No ID, no sign-up, no
              questions asked. Take what you need, leave what you can.
            </p>
          </div>
        </section>

        {/*  Map  */}
        <Section className="-mt-8 relative z-10">
          <div className="rounded-[20px] overflow-hidden shadow-lg">
            <iframe
              src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d24000!2d${FRIDGE_LNG}!3d${FRIDGE_LAT}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDI5JzA1LjAiTiA4McKwNDcnNTMuNSJX!5e0!3m2!1sen!2sus!4v1`}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Community fridge locations  Lakewood, OH"
              className="w-full"
            />
          </div>
        </Section>

        {/*  Fridge Details Card  */}
        <Section>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-[20px] p-8 md:p-10 shadow-sm">
              <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
                <div>
                  <span className="inline-block bg-green-primary/10 text-green-primary text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
                    Now Open
                  </span>
                  <h2 className="font-heading text-2xl md:text-3xl font-bold text-text-dark">
                    {fridgePreview.name}
                  </h2>
                </div>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fridgePreview.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-primary text-white font-semibold rounded-[100px] px-6 py-2.5 hover:bg-green-dark transition-colors"
                >
                  <DirectionsIcon />
                  Get Directions
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left: Info */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-text-medium">
                    <span className="text-green-primary">
                      <MapPinIcon />
                    </span>
                    <span>{fridgePreview.address}</span>
                  </div>
                  <div className="flex items-center gap-3 text-text-medium">
                    <span className="text-green-primary">
                      <ClockIcon />
                    </span>
                    <span>{fridgePreview.hours}</span>
                  </div>
                  <p className="text-text-medium leading-relaxed pt-2">
                    Our flagship community fridge located at the Root Cafe.
                    Stocked daily with fresh produce, prepared meals, and pantry
                    staples. Take what you need, leave what you can.
                  </p>
                </div>

                {/* Right: What's Available */}
                <div>
                  <h3 className="font-semibold text-text-dark mb-4">
                    What&rsquo;s typically available
                  </h3>
                  <ul className="space-y-3">
                    {FRIDGE_FEATURES.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-text-medium"
                      >
                        <span className="text-green-primary">
                          <CheckCircleIcon />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/*  Coming Soon  */}
        <Section bg="bg-bg-linen">
          <div className="text-center mb-10">
            <p className="text-sm font-semibold uppercase tracking-wider text-amber mb-3">
              Coming Soon
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-text-dark">
              More fridges on the way
            </h2>
            <p className="mt-3 text-text-medium max-w-xl mx-auto leading-relaxed">
              We&rsquo;re growing. These neighborhoods are next in line for
              their own community fridge.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {COMING_SOON_LOCATIONS.map((loc) => (
              <div
                key={loc.name}
                className="bg-white rounded-[20px] p-6 shadow-sm border-2 border-dashed border-bg-oat text-center"
              >
                <div className="w-12 h-12 bg-amber/10 text-amber rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <MapPinIcon />
                </div>
                <h3 className="font-heading text-xl font-bold text-text-dark mb-1">
                  {loc.name}
                </h3>
                <p className="text-sm text-text-medium mb-3">
                  {loc.neighborhood}
                </p>
                <span className="inline-block text-xs font-semibold text-amber bg-amber/10 px-3 py-1 rounded-full">
                  {loc.status}
                </span>
              </div>
            ))}
          </div>
        </Section>

        {/*  Host a Fridge CTA  */}
        <Section>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-text-dark leading-tight">
              Want a fridge in your neighborhood?
            </h2>
            <p className="mt-4 text-text-medium leading-relaxed text-lg">
              If you have a spot &mdash; a business, a church, a front porch
              &mdash; we&rsquo;ll help you set up a community fridge. We provide
              guidance, connect you with volunteers, and help spread the word.
            </p>
            <div className="mt-8">
              <Button variant="primary" size="lg" href="/contact">
                Host a Fridge
              </Button>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
