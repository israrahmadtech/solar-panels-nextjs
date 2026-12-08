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
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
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
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <article
                key={value.title}
                data-reveal-item
                className="rounded-3xl border border-border bg-card p-6 shadow-[0_16px_40px_-30px_rgb(10_30_46/0.5)] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/15 text-primary">
                  <value.icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="font-display mt-5 text-lg font-bold text-foreground">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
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
