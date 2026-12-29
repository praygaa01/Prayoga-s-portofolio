/** Shared by the form and the server route, so both apply the same rules. */
export type ContactFields = { name: string; email: string; subject: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

export const limits: Record<keyof ContactFields, number> = { name: 100, email: 200, subject: 150, message: 5000 };

export function validateContact(input: unknown): { fields: ContactFields; errors: ContactErrors } {
  const source = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const read = (key: keyof ContactFields) => (typeof source[key] === "string" ? (source[key] as string).trim() : "");
  const fields: ContactFields = {
    name: read("name").replace(/[\r\n]+/g, " "),
    email: read("email"),
    subject: read("subject").replace(/[\r\n]+/g, " "),
    message: read("message"),
  };

  const errors: ContactErrors = {};
  if (!fields.name) errors.name = "Enter your name.";
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(fields.email)) errors.email = "Enter an email address I can reply to.";
  if (!fields.subject) errors.subject = "Enter a subject.";
  if (fields.message.length < 10) errors.message = "Write a message of at least 10 characters.";
  for (const key of Object.keys(limits) as (keyof ContactFields)[]) {
    if (fields[key].length > limits[key]) errors[key] = `Use ${limits[key]} characters or fewer.`;
  }
  return { fields, errors };
}
