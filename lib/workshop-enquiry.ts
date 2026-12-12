/**
 * Inline workshop enquiry. Posts through the same FormSubmit handler as
 * /contact (ENQUIRY_ENDPOINT via postEnquiry). The honeypot stays out of
 * the payload. The workshop name is what Nic sees in the subject.
 */

export type WorkshopEnquiryInput = {
  workshop: string;
  interest: string;
  name: string;
  email: string;
  company: string;
  message: string;
  honey: string;
};

export type WorkshopEnquiryErrors = Partial<
  Record<"workshop" | "name" | "email" | "company", string>
>;

export function validateWorkshopEnquiry(input: WorkshopEnquiryInput): WorkshopEnquiryErrors {
  const errors: WorkshopEnquiryErrors = {};
  if (!input.workshop.trim()) errors.workshop = "Choose a workshop.";
  if (!input.name.trim()) errors.name = "Add your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.email = "Add a work email address.";
  }
  if (!input.company.trim()) errors.company = "Add your company or role.";
  return errors;
}

export function workshopEnquiryPayload(input: WorkshopEnquiryInput): Record<string, string> {
  const workshop = input.workshop.trim();
  const payload: Record<string, string> = {
    workshop,
    interest: input.interest.trim(),
    interest_label: workshop,
    name: input.name.trim(),
    email: input.email.trim(),
    company: input.company.trim(),
    _subject: `Workshop enquiry: ${workshop}`,
    _template: "table",
    _captcha: "false",
    _replyto: input.email.trim(),
  };
  const message = input.message.trim();
  if (message) payload.message = message;
  return payload;
}
