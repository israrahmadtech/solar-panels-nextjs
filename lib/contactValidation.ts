import * as yup from "yup";

export type ContactFormInputs = {
  name: string;
  phone: string;
  email: string;
  service: string;
  city: string;
  message: string;
};

export const contactSchema: yup.ObjectSchema<ContactFormInputs> = yup.object({
  name: yup
    .string()
    .trim()
    .min(2, "Please enter your name")
    .required("Name is required"),
  phone: yup
    .string()
    .trim()
    .matches(
      /^[+\d][\d\s-]{6,}$/,
      "Please enter a valid phone number",
    )
    .required("Phone number is required"),
  email: yup
    .string()
    .trim()
    .email("Please enter a valid email address")
    .defined(),
  service: yup.string().required("Please choose a service"),
  city: yup.string().trim().defined(),
  message: yup
    .string()
    .trim()
    .min(10, "Please write a little more about what you need")
    .required("Message is required"),
});

export const serviceOptions = [
  "Residential solar system",
  "Commercial / industrial solar",
  "Office solar system",
  "Solar panels, inverter or batteries",
  "Electrical products",
  "Electronics products",
  "Maintenance or repair",
  "Other",
] as const;
