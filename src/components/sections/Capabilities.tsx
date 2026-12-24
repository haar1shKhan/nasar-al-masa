import Eyebrow from "@/components/ui/Eyebrow";
import RowList from "@/components/ui/RowList";

// Each line is taken from the company brochures — nothing here is a claim the documents don't make.
const capabilities = [
  {
    title: "Supply",
    text: "FUJI Universal elevators and escalators, and GAMI chillers, air handling units, fan coil units, rooftop units and split systems, selected for the building instead of from a fixed list.",
  },
  {
    title: "System design",
    text: "Lift traffic, shaft dimensions, cooling loads and space limits are reviewed before equipment is chosen.",
  },
  {
    title: "Installation",
    text: "Lifts and escalators are installed under a strict quality assurance process. HVAC systems are tested and commissioned before handover.",
  },
  {
    title: "Modernisation",
    text: "A dedicated team of engineers upgrades older lifts, from drives and car interiors to rescue devices and access control.",
  },
  {
    title: "Maintenance and repair",
    text: "Lifts of all major brands, including Kone, Mitsubishi, Otis, Schindler and Hitachi, and air-conditioning systems from any manufacturer. The fault is fixed first; the cause is analysed afterwards.",
  },
  {
    title: "Project management",
    text: "One point of contact for programme, procurement and site coordination on residential, commercial and industrial work.",
  },
];

export default function Capabilities() {
  return (
    <section className="bg-stone">
      <div className="gutter py-section">
        <div className="grid-12 mb-16 gap-y-10 md:mb-24">
          <Eyebrow n="04" className="col-span-12 md:col-span-3">
            Capabilities
          </Eyebrow>
          <h2 data-reveal="heading" className="t-statement col-span-12 md:col-span-7">
            What we handle, from first delivery to long-term service.
          </h2>
        </div>
        <RowList items={capabilities} />
      </div>
    </section>
  );
}
