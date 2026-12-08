"use client";

import { useMemo, useState } from "react";
import { Minus, Plus, Send } from "lucide-react";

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
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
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
          <div className="grid overflow-hidden rounded-[2rem] border border-border bg-card shadow-[0_28px_60px_-38px_rgb(10_30_46/0.55)] lg:grid-cols-[1.5fr_1fr]">
            <div className="p-6 sm:p-8">
              <ul className="divide-y divide-border">
                {appliances.map((appliance) => (
                  <li
                    key={appliance.id}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <div>
                      <p className="font-semibold text-foreground">
                        {appliance.label}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        ~{appliance.watts.toLocaleString()} W each
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => adjust(appliance.id, -1)}
                        aria-label={`Remove one ${appliance.label}`}
                        className="grid h-9 w-9 place-items-center rounded-full border border-border transition-colors hover:border-primary hover:text-primary disabled:opacity-40"
                        disabled={counts[appliance.id] === 0}
                      >
                        <Minus className="size-4" aria-hidden="true" />
                      </button>
                      <span className="w-8 text-center font-display text-lg font-bold tabular-nums">
                        {counts[appliance.id]}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjust(appliance.id, 1)}
                        aria-label={`Add one ${appliance.label}`}
                        className="grid h-9 w-9 place-items-center rounded-full border border-border transition-colors hover:border-primary hover:text-primary"
                      >
                        <Plus className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative overflow-hidden bg-ink p-6 sm:p-8">
              <div className="bg-panel-grid absolute inset-0" aria-hidden="true" />
              <div className="relative">
                <p className="text-xs font-bold tracking-[0.22em] text-primary uppercase">
                  Your estimated load
                </p>
                <p className="font-display mt-3 text-5xl font-extrabold text-white tabular-nums">
                  {totalWatts.toLocaleString()}
                  <span className="ml-1 text-2xl text-white/60">W</span>
                </p>
                <p className="mt-4 text-sm font-semibold text-white/70">
                  Suggested inverter size
                </p>
                <p className="font-display mt-1 text-2xl font-bold text-primary">
                  {suggestInverter(totalWatts)}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-white/65">
                  Battery backup depends on how many hours of load-shedding you
                  want to cover. Send us this estimate with your electricity
                  bill and we will size panels, inverter and batteries
                  properly.
                </p>
                <div className="mt-6 space-y-3">
                  <input
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your name"
                    aria-label="Your name"
                    autoComplete="name"
                    className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="Phone number"
                    aria-label="Phone number"
                    autoComplete="tel"
                    className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                  <Button
                    type="button"
                    size="lg"
                    className="w-full"
                    onClick={sendEstimate}
                    disabled={sending || sent}
                  >
                    <Send aria-hidden="true" />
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
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default SizingEstimator;
