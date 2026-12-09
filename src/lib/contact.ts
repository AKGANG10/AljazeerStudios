/** Shared (client + server) contact form schema and validation. */

export const PROJECT_TYPES = [
  "Website",
  "Web application",
  "Digital product",
  "3D / WebGL experience",
  "AI & automation",
  "Not sure yet",
] as const;

export type ContactPayload = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeContact(input: Record<string, unknown>): ContactPayload {
  const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  return {
    name: str(input.name, 120),
    email: str(input.email, 200),
    company: str(input.company, 160),
    projectType: str(input.projectType, 60),
    message: str(input.message, 5000),
  };
}

export function validateContact(p: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};
  if (p.name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL.test(p.email)) errors.email = "Please enter a valid email address.";
  if (!(PROJECT_TYPES as readonly string[]).includes(p.projectType)) errors.projectType = "Please choose a project type.";
  if (p.message.length < 20) errors.message = "Please tell us a little more (at least 20 characters).";
  return errors;
}

export type ContactResponse =
  | { ok: true; mode: "delivered" | "development" }
  | { ok: false; error: "validation"; errors: ContactErrors }
  | { ok: false; error: "not_configured" | "delivery_failed" | "bad_request" };
