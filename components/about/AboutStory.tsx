import Image from "next/image";
import { Check } from "lucide-react";

import { siteImages } from "@/lib/constants";
import Reveal from "@/components/shared/Reveal";

const checklist = [
  "Residential, commercial & industrial solar systems",
  "On-grid, off-grid and hybrid system design",
  "Solar panels, inverters and batteries",
  "Custom steel mounting structures",
  "Electrical parts, equipment & accessories",
  "Electronics parts and components",
  "Installation, maintenance and repair",
  "Service across Pakistan, including KP",
];

const AboutStory = () => {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
        <Reveal className="relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-[2rem] shadow-[0_30px_70px_-35px_rgb(10_30_46/0.55)]">
              <Image
                src={siteImages.aboutHero}
                alt={siteImages.aboutHeroAlt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src={siteImages.showroom}
                alt={siteImages.showroomAlt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src={siteImages.warehouse}
                alt={siteImages.warehouseAlt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          <div
            className="absolute -right-2 -bottom-5 rounded-2xl bg-ink px-5 py-4 text-white shadow-[0_20px_40px_-18px_rgb(10_30_46/0.7)] sm:right-6"
            aria-hidden="true"
          >
            <p className="font-display text-lg leading-none font-extrabold">
              Bara Bazar, KP
            </p>
            <p className="mt-1 text-xs font-semibold tracking-wide text-white/60 uppercase">
              Serving across Pakistan
            </p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-4 inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-primary uppercase">
              <span className="inline-block h-px w-8 bg-primary" aria-hidden="true" />
              Our Story
            </p>
            <h2 className="font-display text-3xl leading-tight font-bold text-balance text-foreground sm:text-4xl">
              A local solar team with{" "}
              <span className="text-gradient-solar">nationwide reach</span>
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              NRCS Solar System is a Bara Bazar based business led by{" "}
              <strong className="font-semibold text-foreground">
                Nazir Muhammad
              </strong>
              , serving homes, shops, offices and industry with complete solar
              solutions — and the electrical and electronics products that keep
              them running.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              From our shop at Adnan Market near HBL Bank, our team designs,
              supplies and installs solar systems across Khyber Pakhtunkhwa
              and throughout Pakistan: rooftop systems for homes, larger
              plants for commercial and industrial customers, custom steel
              structures, solar water pumping, and the maintenance and repair
              support that keeps every system producing.
            </p>
          </Reveal>

          <Reveal stagger className="mt-8">
            <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {checklist.map((item) => (
                <li
                  key={item}
                  data-reveal-item
                  className="flex items-start gap-2.5 text-sm font-medium text-foreground/85"
                >
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default AboutStory;
