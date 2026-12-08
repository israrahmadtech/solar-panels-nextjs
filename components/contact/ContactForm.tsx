"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";
import { MessageCircle, Send } from "lucide-react";

import { whatsappLink } from "@/lib/config";
import {
  contactSchema,
  serviceOptions,
  type ContactFormInputs,
} from "@/lib/contactValidation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const inputClasses =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25";

const labelClasses = "mb-1.5 block text-sm font-semibold text-foreground";

const errorClasses = "mt-1.5 text-sm text-red-600";

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormInputs>({
    resolver: yupResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "",
      service: "",
      city: "",
      message: "",
    },
  });

  const onSubmit = (data: ContactFormInputs) => {
    const lines = [
      "Assalam-o-Alaikum, I want a quotation from NRCS Solar System.",
      "",
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Service: ${data.service}`,
      data.city ? `City: ${data.city}` : null,
      "",
      data.message,
    ].filter((line): line is string => line !== null);

    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp with your enquiry…");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClasses}>
            Your name
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="e.g. Ahmad Khan"
            className={inputClasses}
            {...register("name")}
          />
          {errors.name && <p className={errorClasses}>{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="contact-phone" className={labelClasses}>
            Phone / WhatsApp
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            placeholder="03xx-xxxxxxx"
            className={inputClasses}
            {...register("phone")}
          />
          {errors.phone && (
            <p className={errorClasses}>{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-service" className={labelClasses}>
            What do you need?
          </label>
          <select
            id="contact-service"
            className={cn(inputClasses, "appearance-none")}
            {...register("service")}
          >
            <option value="">Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.service && (
            <p className={errorClasses}>{errors.service.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-city" className={labelClasses}>
            Your city <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <input
            id="contact-city"
            type="text"
            autoComplete="address-level2"
            placeholder="e.g. Peshawar"
            className={inputClasses}
            {...register("city")}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClasses}>
          Tell us about your requirement
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="e.g. I need a solar system for my home. We use 2 ACs, a fridge, fans and lights, and load-shedding is heavy in our area."
          className={cn(inputClasses, "resize-y")}
          {...register("message")}
        />
        {errors.message && (
          <p className={errorClasses}>{errors.message.message}</p>
        )}
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
        <Send aria-hidden="true" />
        Send Enquiry on WhatsApp
      </Button>

      <p className="flex items-start gap-2 text-sm text-muted-foreground">
        <MessageCircle className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
        This form opens WhatsApp with your enquiry already written — just press
        send there and our team will reply with guidance and a quotation.
      </p>
    </form>
  );
};

export default ContactForm;
