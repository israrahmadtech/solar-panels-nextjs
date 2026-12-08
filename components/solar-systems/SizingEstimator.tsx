"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { CheckCircle2, Minus, Plus, Send } from "lucide-react";

import toast from "react-hot-toast";

import { sendFormSubmit } from "@/lib/formsubmit";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/shared/Reveal";
import SectionHeading from "@/components/shared/SectionHeading";

/**
 * Rough load estimator using typical appliance wattages.
 * Guidance only — final sizing always follows a site survey.
 */
const appliances = [
  { id: "ac", label: "Air conditioner (1 ton)", watts: 1200 },
  { id: "fridge", label: "Refrigerator", watts: 200 },
  { id: "fan", label: "Ceiling fan", watts: 75 },
  { id: "light", label: "LED light", watts: 12 },
  { id: "tv", label: "TV", watts: 100 },
  { id: "pump", label: "Water pump / motor", watts: 750 },
  { id: "washer", label: "Washing machine", watts: 500 },
  { id: "iron", label: "Iron", watts: 1000 },
] as const;

type ApplianceId = (typeof appliances)[number]["id"];

const suggestInverter = (watts: number): string => {
  if (watts === 0) return "Add appliances to see a suggestion";
  if (watts <= 800) return "Around 1 kW class";
  if (watts <= 1600) return "Around 2 kW class";
  if (watts <= 2800) return "Around 3 kW class";
  if (watts <= 4500) return "Around 5 kW class";
  if (watts <= 7500) return "Around 8 kW class";
  if (watts <= 10000) return "Around 10 kW class";
  return "Larger commercial system — talk to us";
};

const SizingEstimator = () => {
  const [counts, setCounts] = useState<Record<ApplianceId, number>>({
    ac: 1,
    fridge: 1,
    fan: 4,
    light: 8,
    tv: 1,
    pump: 0,
    washer: 1,
    iron: 0,
  });

  const totalWatts = useMemo(
    () =>
      appliances.reduce(
        (sum, appliance) => sum + counts[appliance.id] * appliance.watts,
        0,
      ),
    [counts],
  );

  // Animated readout of the total. The tween writes straight to the DOM
  // node (no state churn per frame) and jumps to the value when the
  // visitor prefers reduced motion.
  const wattsRef = useRef<HTMLSpanElement>(null);
  const tweenState = useRef({ value: totalWatts });

  useEffect(() => {
    const write = (value: number) => {
      if (wattsRef.current) {
        wattsRef.current.textContent = Math.round(value).toLocaleString();
      }
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      tweenState.current.value = totalWatts;
      write(totalWatts);
      return;
    }
    const tween = gsap.to(tweenState.current, {
      value: totalWatts,
      duration: 0.5,
      ease: "power2.out",
      onUpdate: () => write(tweenState.current.value),
    });
    return () => {
      tween.kill();
    };
  }, [totalWatts]);

  const adjust = (id: ApplianceId, delta: number) => {
    setCounts((current) => ({
      ...current,
      [id]: Math.max(0, Math.min(30, current[id] + delta)),
    }));
  };

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const applianceSummary = appliances
    .filter((appliance) => counts[appliance.id] > 0)
    .map((appliance) => `${appliance.label} x ${counts[appliance.id]}`)
    .join(", ");

  const sendEstimate = async () => {
    if (name.trim().length < 2 || phone.replace(/\D/g, "").length < 7) {
      toast.error("Please add your name and phone number first.");
      return;
    }
    setSending(true);
    const ok = await sendFormSubmit(
      {
        Name: name.trim(),
        Phone: phone.trim(),
        "Estimated load": `${totalWatts.toLocaleString()} W`,
        "Suggested inverter": suggestInverter(totalWatts),
        Appliances: applianceSummary,
        Message:
          "I used the sizing estimator on your website. Please guide me on the right system and quotation.",
      },
      "Solar sizing estimate — NRCS website",
    );
    setSending(false);
    if (ok) {
      setSent(true);
      toast.success("Estimate sent! Our team will contact you soon.");
    } else {
      toast.error("Could not send just now. Please call us on 0333-9988467.");
    }
  };

  return (
    <section id="estimator" className="scroll-mt-28 bg-background">
      <div className="container-x py-20 lg:py-28 2xl:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Sizing Guide"
            title={
              <>
                What size system{" "}
                <span className="text-gradient-solar">do you need?</span>
              </>
            }
            description="Add the appliances you want to run and get a rough idea of your load. Final sizing is always confirmed with your bill and a site survey — this is guidance, not a quotation."
          />
        </Reveal>

        <Reveal className="mt-14">
          <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
            <div className="rounded-[2rem] border border-border bg-card p-6 shadow-[0_28px_60px_-38px_rgb(0_51_122/0.55)] sm:p-8">
              <h3 className="font-display text-lg font-bold text-foreground">
                Your appliances
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Use the + and − buttons to match what you want to run on
                solar.
              </p>
              <ul className="mt-4 divide-y divide-border">
                {appliances.map((appliance) => {
                  const count = counts[appliance.id];
                  return (
                    <li
                      key={appliance.id}
                      className="flex items-center justify-between gap-3 py-3.5 sm:gap-4"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-foreground">
                          {appliance.label}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          ~{appliance.watts.toLocaleString()} W each
                          {count > 0 && (
                            <span className="font-semibold text-primary">
                              {" "}
                              · {(count * appliance.watts).toLocaleString()} W
                              total
                            </span>
                          )}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                        <button
                          type="button"
                          onClick={() => adjust(appliance.id, -1)}
                          aria-label={`Remove one ${appliance.label}`}
                          className="grid h-11 w-11 place-items-center rounded-full border border-border transition-colors hover:border-primary hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none disabled:opacity-40"
                          disabled={count === 0}
                        >
                          <Minus className="size-4" aria-hidden="true" />
                        </button>
                        <span
                          className="font-display w-8 text-center text-lg font-bold tabular-nums"
                          aria-live="polite"
                          aria-label={`${count} ${appliance.label}`}
                        >
                          {count}
                        </span>
                        <button
                          type="button"
                          onClick={() => adjust(appliance.id, 1)}
                          aria-label={`Add one ${appliance.label}`}
                          className="grid h-11 w-11 place-items-center rounded-full border border-border transition-colors hover:border-primary hover:bg-primary hover:text-white focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none"
                        >
                          <Plus className="size-4" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <aside className="relative overflow-hidden rounded-[2rem] bg-ink p-6 shadow-[0_28px_60px_-38px_rgb(0_51_122/0.7)] sm:p-8 lg:sticky lg:top-28">
              <div
                className="bg-panel-grid absolute inset-0"
                aria-hidden="true"
              />
              <div
                className="absolute -top-20 right-0 h-56 w-56 rounded-full bg-primary/30 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative">
                <p className="text-xs font-bold tracking-[0.22em] text-accent uppercase">
                  Your estimated load
                </p>
                <p className="font-display mt-3 text-5xl font-extrabold text-white tabular-nums sm:text-6xl">
                  <span ref={wattsRef}>{totalWatts.toLocaleString()}</span>
                  <span className="ml-1 text-2xl text-white/60">W</span>
                </p>
                <p className="mt-4 text-sm font-semibold text-white/70">
                  Suggested inverter size
                </p>
                <p className="font-display mt-1 text-2xl font-bold text-accent">
                  {suggestInverter(totalWatts)}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-white/65">
                  Battery backup depends on how many hours of load-shedding
                  you want to cover. Send us this estimate with your
                  electricity bill and we will size panels, inverter and
                  batteries properly.
                </p>
                <div className="mt-6 space-y-3">
                  <div>
                    <label
                      htmlFor="estimator-name"
                      className="mb-1.5 block text-sm font-semibold text-white"
                    >
                      Your name
                    </label>
                    <input
                      id="estimator-name"
                      type="text"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Your name"
                      aria-label="Your name"
                      autoComplete="name"
                      className="h-12 w-full rounded-xl border border-white/20 bg-white/10 px-4 text-sm text-white placeholder:text-white/40 focus:border-accent focus:ring-2 focus:ring-accent/30 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="estimator-phone"
                      className="mb-1.5 block text-sm font-semibold text-white"
                    >
                      Phone number
                    </label>
                    <input
                      id="estimator-phone"
                      type="tel"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      placeholder="Phone number"
                      aria-label="Phone number"
                      autoComplete="tel"
                      className="h-12 w-full rounded-xl border border-white/20 bg-white/10 px-4 text-sm text-white placeholder:text-white/40 focus:border-accent focus:ring-2 focus:ring-accent/30 focus:outline-none"
                    />
                  </div>
                  <Button
                    type="button"
                    size="lg"
                    className="w-full"
                    onClick={sendEstimate}
                    disabled={sending || sent}
                  >
                    {sent ? (
                      <CheckCircle2 aria-hidden="true" />
                    ) : (
                      <Send aria-hidden="true" />
                    )}
                    {sent
                      ? "Estimate Sent"
                      : sending
                        ? "Sending…"
                        : "Email This Estimate"}
                  </Button>
                  <p className="text-xs leading-relaxed text-white/50">
                    Your estimate goes to our email inbox — no account or
                    app needed.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default SizingEstimator;
