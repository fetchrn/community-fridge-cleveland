import Image from "next/image";
import Button from "@/components/shared/Button";
import Section from "@/components/shared/Section";
import ScrollReveal from "@/components/ScrollReveal";
import {
  images,
  stats,
  steps,
  fridgePreview,
  testimonial,
} from "@/lib/constants";

/* 
   1. HERO
    */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Green gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-green-dark via-green-primary to-green-primary" />

      {/* Background image overlay */}
      <div className="absolute inset-0">
        <Image
          src={images.heroBackground}
          alt=""
          fill
          className="object-cover opacity-15"
          priority
          sizes="100vw"
        />
      </div>

      {/* Bottom gradient fade to cream */}
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-bg-cream to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8 text-center pt-32 pb-24">
        {/* Tag pill */}
        <span className="inline-block mb-8 px-5 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-medium text-white/90 tracking-wide">
          Mutual Aid in Cleveland
        </span>

        {/* Headline */}
        <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] tracking-tight">
          Free food.
          <br />
          No strings.
          <br />
          <span className="text-gold">No questions.</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-8 max-w-2xl mx-auto text-lg sm:text-xl text-white/80 leading-relaxed font-body">
          Community Fridge Cleveland keeps fridges stocked with fresh food across
          the city. Take what you need. Give what you can. It&apos;s that simple.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            variant="secondary"
            size="lg"
            href="/find-a-fridge"
            className="min-w-[180px] text-base"
          >
            Find a Fridge
          </Button>
          <Button
            href="/get-involved"
            size="lg"
            className="min-w-[180px] text-base bg-transparent border-2 border-white text-white hover:bg-white hover:text-green-dark"
          >
            Get Involved
          </Button>
        </div>
      </div>
    </section>
  );
}

/* 
   2. IMPACT STATS
    */
function ImpactStats() {
  return (
    <Section bg="bg-white" id="impact">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
        {stats.map((stat, i) => (
          <ScrollReveal key={stat.label} delay={i * 100}>
            <div className="flex flex-col items-center gap-2">
              <span className="font-heading text-5xl sm:text-6xl font-bold text-green-primary leading-none">
                {stat.value}
              </span>
              <span className="text-text-medium text-sm sm:text-base leading-snug max-w-[180px]">
                {stat.label}
              </span>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}

/* 
   3. HOW IT WORKS
    */
function HowItWorks() {
  return (
    <Section bg="bg-bg-cream" id="how-it-works">
      <ScrollReveal>
        <div className="text-center mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-text-dark">
            Three ways to be part of this
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {steps.map((step, i) => (
          <ScrollReveal key={step.title} delay={i * 120}>
            <div className="group bg-white rounded-[20px] p-8 sm:p-10 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
              {/* Step number */}
              <span className="text-xs font-semibold text-text-medium/50 tracking-widest uppercase mb-4">
                Step {step.number}
              </span>

              {/* Emoji */}
              <span className="text-5xl mb-5 block" role="img" aria-label={step.title}>
                {step.emoji}
              </span>

              {/* Title */}
              <h3 className="font-heading text-2xl font-bold text-text-dark mb-3">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-text-medium leading-relaxed flex-1">
                {step.description}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}

/* 
   4. MISSION
    */
function Mission() {
  return (
    <Section bg="bg-white" id="mission">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Image */}
        <ScrollReveal>
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
            <Image
              src={images.mission}
              alt="Fresh produce at a community fridge"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </ScrollReveal>

        {/* Text */}
        <ScrollReveal delay={150}>
          <div className="flex flex-col gap-6">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-text-dark leading-tight">
              Food is a right,
              <br />
              not a privilege.
            </h2>
            <div className="space-y-4 text-text-medium text-lg leading-relaxed">
              <p>
                We believe that no one should go hungry  especially not in a city
                with so much to give. Community Fridge Cleveland places refrigerators
                in neighborhoods across the city, stocked by volunteers and neighbors
                who care.
              </p>
              <p>
                There are no applications, no qualifications, no questions asked.
                If you&apos;re hungry, the food is yours. If you have extra, the
                fridge is open.
              </p>
            </div>
            <div className="mt-2">
              <Button variant="primary" size="lg" href="/about">
                Learn Our Story
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </Section>
  );
}

/* 
   5. FRIDGE LOCATION PREVIEW
    */
function FridgePreview() {
  return (
    <Section bg="bg-bg-cream" id="fridges">
      <ScrollReveal>
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-text-dark">
            Find free food near you
          </h2>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={100}>
        <div className="bg-white rounded-[20px] overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Fridge image */}
            <div className="relative aspect-[4/3] md:aspect-auto">
              <Image
                src={fridgePreview.image}
                alt={fridgePreview.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Details */}
            <div className="p-8 sm:p-10 flex flex-col justify-center gap-5">
              {/* Active badge */}
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-primary" />
                </span>
                <span className="text-sm font-semibold text-green-primary uppercase tracking-wide">
                  Active Now
                </span>
              </div>

              {/* Name */}
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-text-dark">
                {fridgePreview.name}
              </h3>

              {/* Address */}
              <p className="text-text-medium leading-relaxed">
                {fridgePreview.address}
              </p>

              {/* Hours */}
              <p className="text-sm text-text-medium">
                <span className="font-semibold text-text-dark">Hours:</span>{" "}
                {fridgePreview.hours}
              </p>

              {/* CTA */}
              <div className="mt-2">
                <Button variant="primary" size="md" href="/find-a-fridge">
                  View All Fridges
                </Button>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </Section>
  );
}

/* 
   6. TESTIMONIAL
    */
function Testimonial() {
  return (
    <section className="bg-green-primary py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
        <ScrollReveal>
          <blockquote className="flex flex-col items-center gap-8">
            {/* Decorative quote mark */}
            <span className="font-heading text-7xl text-white/20 leading-none select-none">
              &ldquo;
            </span>

            <p className="font-heading text-2xl sm:text-3xl md:text-4xl text-white italic leading-relaxed -mt-10">
              {testimonial.quote}
            </p>

            <footer className="text-white/70 text-base sm:text-lg font-medium">
              &mdash; {testimonial.author}
            </footer>
          </blockquote>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* 
   7. CTA BANNER
    */
function CTABanner() {
  return (
    <Section bg="bg-bg-linen" id="cta">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto flex flex-col items-center gap-6">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-text-dark">
            This works because of you.
          </h2>
          <p className="text-text-medium text-lg leading-relaxed">
            Every dollar donated stocks a fridge. Every hour volunteered feeds a
            family. Every share brings someone one step closer to a meal. This
            movement is nothing without its people.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
            <Button variant="primary" size="lg" href="/get-involved#donate" className="min-w-[180px]">
              Donate Now
            </Button>
            <Button variant="outline" size="lg" href="/get-involved" className="min-w-[180px]">
              Volunteer With Us
            </Button>
          </div>
        </div>
      </ScrollReveal>
    </Section>
  );
}

/* 
   PAGE
    */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ImpactStats />
      <HowItWorks />
      <Mission />
      <FridgePreview />
      <Testimonial />
      <CTABanner />
    </>
  );
}
