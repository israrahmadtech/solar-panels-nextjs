"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";
import { CheckCircle2, ChevronDown, Mail, Send } from "lucide-react";

import { sendFormSubmit } from "@/lib/formsubmit";
import {
  contactSchema,
  serviceOptions,
  type ContactFormInputs,
} from "@/lib/contactValidation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const inputClasses =
  "h-12 w-full rounded-2xl border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground/70 transition-all focus:border-primary focus:ring-2 focus:ring-primary/25 focus:outline-none";

const labelClasses = "mb-1.5 block text-sm font-semibold text-foreground";

const errorClasses = "mt-1.5 text-sm font-medium text-red-600";

const errorInputClasses =
  "border-red-400 focus:border-red-500 focus:ring-red-200";

interface ContactFormProps {
  /** Prefilled message, e.g. when arriving from a product page. */
  initialMessage?: string;
}

const ContactForm = ({ initialMessage = "" }: ContactFormProps) => {
  const [submitted, setSubmitted] = useState(false);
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
      email: "",
      service: "",
      city: "",
      message: initialMessage,
    },
  });

  const onSubmit = async (data: ContactFormInputs) => {
    const sent = await sendFormSubmit(
      {
        Name: data.name,
        Phone: data.phone,
        ...(data.email ? { Email: data.email, _replyto: data.email } : {}),
        Service: data.service,
        ...(data.city ? { City: data.city } : {}),
        Message: data.message,
      },
      `New website enquiry — ${data.service}`,
    );

    if (sent) {
      toast.success("Enquiry sent! Our team will contact you soon.");
      reset();
      setSubmitted(true);
    } else {
      toast.error(
        "Could not send just now. Please call us on 0333-9988467.",
      );
    }
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-primary/25 bg-sand p-7 text-center sm:p-9">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-primary text-white shadow-[0_14px_30px_-12px_rgb(0_96_192/0.7)]">
          <CheckCircle2 className="size-7" aria-hidden="true" />
        </span>
        <h3 className="font-display mt-5 text-2xl font-bold text-foreground">
          Enquiry sent
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          Thank you — your enquiry is on its way to our email inbox. Our team
          will contact you with guidance and a quotation. For anything urgent,
          call us on 0333-9988467.
        </p>
        <Button
          type="button"
          variant="outline"
          size="lg"
          className="mt-6"
          onClick={() => setSubmitted(false)}
        >
          Send Another Enquiry
        </Button>
      </div>
    );
  }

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
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={cn(inputClasses, errors.name && errorInputClasses)}
            {...register("name")}
          />
          {errors.name && (
            <p id="contact-name-error" className={errorClasses}>
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className={labelClasses}>
            Phone number
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            placeholder="03xx-xxxxxxx"
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            className={cn(inputClasses, errors.phone && errorInputClasses)}
            {...register("phone")}
          />
          {errors.phone && (
            <p id="contact-phone-error" className={errorClasses}>
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-service" className={labelClasses}>
            What do you need?
          </label>
          <div className="relative">
            <select
              id="contact-service"
              aria-invalid={errors.service ? true : undefined}
              aria-describedby={
                errors.service ? "contact-service-error" : undefined
              }
              className={cn(
                inputClasses,
                "appearance-none pr-11",
                errors.service && errorInputClasses,
              )}
              {...register("service")}
            >
              <option value="">Select a service</option>
              {serviceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
          {errors.service && (
            <p id="contact-service-error" className={errorClasses}>
              {errors.service.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-city" className={labelClasses}>
            Your city{" "}
            <span className="font-normal text-muted-foreground">
              (optional)
            </span>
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

        <div className="sm:col-span-2">
          <label htmlFor="contact-email" className={labelClasses}>
            Email{" "}
            <span className="font-normal text-muted-foreground">
              (optional)
            </span>
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="e.g. ahmad@example.com"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={cn(inputClasses, errors.email && errorInputClasses)}
            {...register("email")}
          />
          {errors.email && (
            <p id="contact-email-error" className={errorClasses}>
              {errors.email.message}
            </p>
          )}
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
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          className={cn(
            inputClasses,
            "h-auto resize-y py-3",
            errors.message && errorInputClasses,
          )}
          {...register("message")}
        />
        {errors.message && (
          <p id="contact-message-error" className={errorClasses}>
            {errors.message.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        className="w-full sm:w-auto"
        disabled={isSubmitting}
      >
        <Send aria-hidden="true" />
        {isSubmitting ? "Sending…" : "Send Enquiry"}
      </Button>

      <p className="flex items-start gap-2 text-sm text-muted-foreground">
        <Mail
          className="mt-0.5 size-4 shrink-0 text-accent"
          aria-hidden="true"
        />
        Your enquiry goes straight to our email inbox — our team replies with
        guidance and a quotation.
      </p>
    </form>
  );
};

export default ContactForm;
