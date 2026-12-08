import { Handshake, MapPinned, ShieldCheck, Wrench } from "lucide-react";

import Reveal from "@/components/shared/Reveal";
import SectionHeading from "@/components/shared/SectionHeading";

const values = [
  {
    icon: ShieldCheck,
    title: "Honest sizing, honest quotes",
    summary:
      "We size your system from your real load and bill, explain every component, and quote clearly before any work begins.",
  },
  {
    icon: Wrench,
    title: "Built and supported by one team",
    summary:
      "Structure, panels, inverter, batteries and wiring — installed by our team and supported afterwards with maintenance and repair.",
  },
  {
    icon: MapPinned,
    title: "Local roots, nationwide service",
    summary:
      "Based in Bara Bazar, Khyber Pakhtunkhwa, with installations and service delivered across Pakistan.",
  },
  {
    icon: Handshake,
    title: "Everything under one roof",
    summary:
      "Solar systems plus electrical and electronics products — one shop, one team, one point of responsibility.",
  },
];

const ValuesGrid = () => {
  return (
    <section className="bg-sand">
      <div className="container-x py-20 lg:py-28 2xl:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="What We Stand For"
            title={
              <>
                The NRCS way of{" "}
                <span className="text-gradient-solar">doing solar</span>
              </>
            }
            description="Four commitments shape every quotation, installation and repair we take on."
          />
        </Reveal>

        <Reveal stagger className="mt-14">
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {values.map((value, index) => (
              <article
                key={value.title}
                data-reveal-item
                className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-[0_16px_40px_-30px_rgb(0_51_122/0.45)] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-[0_28px_55px_-24px_rgb(0_96_192/0.45)] sm:p-7"
              >
                <span
                  className="font-display absolute -top-3 right-4 text-6xl font-extrabold text-primary/10 select-none"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  <value.icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="font-display relative mt-5 text-lg font-bold text-foreground">
                  {value.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                  {value.summary}
                </p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ValuesGrid;
