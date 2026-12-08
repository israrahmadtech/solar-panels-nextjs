import { siteConfig } from "@/lib/config";

/**
 * Sends a website form enquiry to the business inbox via FormSubmit
 * (https://formsubmit.co) — no backend, account or API key needed.
 *
 * FormSubmit answers HTTP 200 for almost everything, so the JSON body is
 * what decides success: `success` comes back as the string "true".
 * Before the inbox is activated, FormSubmit replies with an activation
 * message and holds the submission — it is delivered once the owner
 * clicks "Activate Form" in the email FormSubmit sends, so an activation
 * reply still counts as received here.
 */
export async function sendFormSubmit(
  fields: Record<string, string>,
  subject: string,
): Promise<boolean> {
  try {
    const response = await fetch(siteConfig.formSubmitEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        ...fields,
        _subject: subject,
        _template: "table",
        _captcha: "false",
        _honey: "",
      }),
    });

    const data = (await response.json().catch(() => null)) as {
      success?: boolean | string;
      message?: string;
    } | null;

    if (data?.success === true || data?.success === "true") return true;
    return typeof data?.message === "string" && /activ/i.test(data.message);
  } catch {
    return false;
  }
}
