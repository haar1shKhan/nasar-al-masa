import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHeader from "@/components/ui/PageHeader";
import Eyebrow from "@/components/ui/Eyebrow";
import ArrowLink from "@/components/ui/ArrowLink";
import PlainList from "@/components/ui/PlainList";
import RowList from "@/components/ui/RowList";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { company } from "@/data/company";

export const metadata: Metadata = pageMetadata({
  title: "About: Lift and HVAC Company in the UAE",
  description:
    "Nasar Al Masa designs, installs and maintains lifts, escalators and air conditioning in the UAE. See its capabilities, equipment partners and approach to service.",
  path: "/about",
});

// Source: "About Us", "Our Strength Points" and "About Founder" in the company brochures.
const strengths = [
  {
    title: "Two named manufacturers",
    text: "Sole supplier of FUJI Universal elevators and escalators in the Gulf countries. Authorised supplier and installer of GAMI air conditioners.",
  },
  {
    title: "Every major brand maintained",
    text: "Lift maintenance covers Kone, Mitsubishi, Otis, Schindler, Hitachi, Thyssenkrupp and others, including unbranded lifts. HVAC service covers systems from any manufacturer, so an owner can keep existing equipment under one contract.",
  },
  {
    title: "Problem first, responsibility after",
    text: "The stated service standard is to be prepared to solve the problem first, then divide the responsibility. Service is restored before root-cause analysis begins.",
  },
  {
    title: "Tested before handover",
    text: "GAMI equipment follows AHRI, Eurovent, ESMA, SASO and QCC standards, with coil testing, run testing and final inspection at the factory. On site, systems are tested and commissioned.",
  },
  {
    title: "Designed for the building",
    text: "Load, traffic, shaft size, plant space and power supply are reviewed before equipment is selected. Lifts and HVAC units can both be customised where a standard model does not fit.",
  },
  {
    title: "Clear project management",
    text: "Contracts follow a structured process with direct communication, so clients, consultants and contractors know what is being delivered and when.",
  },
];

const sectors = [
  "Villas and private homes",
  "Residential towers",
  "Commercial buildings",
  "Hospitals and clinics",
  "Schools",
  "Public buildings",
  "Hotels and retail",
  "Industrial facilities",
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Elevators and air-conditioning, supplied and kept running."
        intro="Nasar Al Masa Technical Service L.L.C works in two disciplines, vertical transport and HVAC. It covers design, supply, installation, modernisation and maintenance for homes, commercial buildings and industrial sites in the UAE."
      />

      <section className="gutter py-section-sm">
        <div className="grid-12 gap-y-16">
          <div className="col-span-12 md:col-span-5">
            <Eyebrow n="01">Elevators & Escalators</Eyebrow>
            <h2 className="t-title mt-6">{company.partners.elevators}</h2>
            <p data-reveal="fade" className="t-body mt-6 text-smoke">
              FUJI Universal elevators and escalators are installed in more than 20 countries and carry CE and TUV
              certification. Nasar Al Masa supplies them across the Gulf, from design and supply through installation
              to maintenance, and runs a modernisation team for existing lifts.
            </p>
            <p data-reveal="fade" className="t-body mt-5 text-smoke">
              The range includes passenger, hospital, freight, observation, home and car lifts, dumbwaiters, escalators
              and moving walks. Each is made to the building&rsquo;s requirements, with speeds of up to 10 m/s where the
              height calls for it.
            </p>
            <div className="mt-8">
              <ArrowLink href="/services/elevators-escalators">Elevators &amp; Escalators</ArrowLink>
            </div>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8">
            <Eyebrow n="02">HVAC</Eyebrow>
            <h2 className="t-title mt-6">{company.partners.hvac}</h2>
            <p data-reveal="fade" className="t-body mt-6 text-smoke">
              GAMI is a GCC manufacturer whose chillers, air handling units, fan coil units and rooftop packaged units
              are built for ambient temperatures of 52 to 56 °C. Nasar Al Masa plans, installs, tests and maintains
              the systems, and has completed major projects in joint venture with Golden Rocks.
            </p>
            <p data-reveal="fade" className="t-body mt-5 text-smoke">
              Systems range from 1.5 TR splits for a villa to chillers of up to 500 TR. Hygienic units serve hospitals
              and food production, and customised units are available for corrosive or restricted sites.
            </p>
            <div className="mt-8">
              <ArrowLink href="/services/hvac">HVAC</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-stone">
        <div className="gutter py-section">
          <div className="grid-12 mb-16 gap-y-10 md:mb-24">
            <Eyebrow className="col-span-12 md:col-span-3">How we work</Eyebrow>
            <h2 data-reveal="heading" className="t-statement col-span-12 md:col-span-7">
              What the work is built on.
            </h2>
          </div>
          <RowList items={strengths} />
          <PlainList heading="Buildings served" items={sectors} className="mt-section-sm" />
        </div>
      </section>

      <section className="gutter py-section">
        <div className="grid-12 gap-y-10">
          <Eyebrow as="h2" className="col-span-12 md:col-span-3">
            Leadership
          </Eyebrow>
          <div data-reveal="fade" className="col-span-12 md:col-span-6 md:col-start-6">
            <p className="t-body-lg">
              The company was founded by Khan Salim Yasin, a construction leader with more than 25 years of experience
              delivering residential, commercial and government projects across the UAE.
            </p>
            <p className="t-body mt-6 text-smoke">
              Earlier roles as construction manager, project manager and project director covered site teams,
              procurement, budgeting and compliance. That background shapes how lift and HVAC work is coordinated with
              the main contractor, the consultant and other trades.
            </p>
            <p className="t-body mt-6 text-smoke">
              The company&rsquo;s stated aim is quality through people and technology, with timely delivery, fair cost and
              the safety of passengers as constant measures.
            </p>
            <div className="mt-8">
              <ArrowLink href="/projects">See the projects</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
