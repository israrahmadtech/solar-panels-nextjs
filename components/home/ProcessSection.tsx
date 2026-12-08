import { processSteps } from "@/lib/constants";
import Reveal from "@/components/shared/Reveal";
import SectionHeading from "@/components/shared/SectionHeading";

const ProcessSection = () => {
  return (
    <section className="relative overflow-hidden bg-sand">
      <div className="bg-panel-grid-light absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="How We Work"
            title={
              <>
                From first call to <span className="text-gradient-solar">switch-on</span>
              </>
            }
            description="A clear, honest process — so you always know what happens next, what it includes, and what your system will do for you."
          />
        </Reveal>

        <Reveal stagger className="mt-14">
          <ol className="relative grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {processSteps.map((step, index) => (
              <li
                key={step.title}
                data-reveal-item
                className="group relative rounded-3xl border border-border bg-card p-6 shadow-[0_16px_40px_-30px_rgb(10_30_46/0.5)] transition-all duration-300 hover:-translate-y-1.5"
              >
                <span className="font-display text-5xl font-extrabold text-primary/25 transition-colors duration-300 group-hover:text-primary/50">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display mt-4 text-lg font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.summary}
                </p>
                {index < processSteps.length - 1 && (
                  <span
                    className="absolute top-10 -right-4 hidden h-px w-8 bg-primary/40 xl:block"
                    aria-hidden="true"
                  />
                )}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
};

export default ProcessSection;
