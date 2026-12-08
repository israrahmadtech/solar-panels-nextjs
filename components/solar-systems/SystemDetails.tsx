import { Check } from "lucide-react";

import { comparisonRows, systemTypes } from "@/lib/constants";
import Reveal from "@/components/shared/Reveal";
import SectionHeading from "@/components/shared/SectionHeading";

const SystemDetails = () => {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="System Types"
            title={
              <>
                Three ways to go solar —{" "}
                <span className="text-gradient-solar">one right answer for you</span>
              </>
            }
            description="The right choice depends on your grid reliability, load-shedding pattern and budget. Here is how they compare."
          />
        </Reveal>

        <Reveal stagger className="mt-14">
          <div className="grid gap-6 lg:grid-cols-3">
            {systemTypes.map((system) => (
              <article
                key={system.id}
                data-reveal-item
                className="flex flex-col rounded-3xl border border-border bg-card p-7 shadow-[0_18px_45px_-32px_rgb(10_30_46/0.5)] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50"
              >
                <p className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
                  {system.tagline}
                </p>
                <h3 className="font-display mt-2 text-2xl font-bold text-foreground">
                  {system.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {system.summary}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {system.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-foreground/85"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <p className="mt-auto pt-6 text-sm font-semibold text-foreground">
                  Best for:{" "}
                  <span className="font-medium text-muted-foreground">
                    {system.bestFor.join(" • ")}
                  </span>
                </p>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <div className="overflow-x-auto rounded-3xl border border-border bg-card shadow-[0_18px_45px_-32px_rgb(10_30_46/0.5)]">
            <table className="w-full min-w-[42rem] text-left text-sm">
              <caption className="sr-only">
                Comparison of on-grid, off-grid and hybrid solar systems
              </caption>
              <thead>
                <tr className="bg-ink text-white">
                  <th scope="col" className="px-6 py-4 font-display font-bold">
                    Compare
                  </th>
                  <th scope="col" className="px-6 py-4 font-display font-bold">
                    On-Grid
                  </th>
                  <th scope="col" className="px-6 py-4 font-display font-bold">
                    Off-Grid
                  </th>
                  <th scope="col" className="px-6 py-4 font-display font-bold">
                    Hybrid
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, index) => (
                  <tr
                    key={row.feature}
                    className={index % 2 === 0 ? "bg-card" : "bg-sand"}
                  >
                    <th
                      scope="row"
                      className="px-6 py-4 font-semibold whitespace-nowrap text-foreground"
                    >
                      {row.feature}
                    </th>
                    <td className="px-6 py-4 text-muted-foreground">{row.onGrid}</td>
                    <td className="px-6 py-4 text-muted-foreground">{row.offGrid}</td>
                    <td className="px-6 py-4 text-muted-foreground">{row.hybrid}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default SystemDetails;
