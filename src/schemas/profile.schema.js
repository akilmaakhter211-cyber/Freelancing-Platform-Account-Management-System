import { z } from "zod";

const httpUrl = z
  .string()
  .trim()
  .url()
  .refine(
    (value) =>
      ["http:", "https:"].includes(new URL(value).protocol),
    "Use a valid HTTP or HTTPS URL"
  );

const optionalUrl = z.union([z.literal(""), httpUrl]);

export const profileFormSchema = z.object({
  fullName: z.string().trim().min(1, "Name is required").max(100),
  professionalTitle: z.string().trim().max(120),
  bio: z.string().trim().max(2000),
  skills: z.string(),
  categories: z
    .string()
    .max(960)
    .refine((value) => {
      const categories = value
        .split(",")
        .map((category) => category.trim())
        .filter(Boolean);
      return (
        categories.length <= 12 &&
        categories.every((category) => category.length <= 80)
      );
    }, "Use up to 12 categories, each no longer than 80 characters"),
  experienceYears: z.string().regex(/^\d{0,2}$/, "Enter years as a whole number"),
  hourlyRate: z
    .string()
    .regex(/^(?:\d{0,7}(?:\.\d{0,2})?)?$/, "Enter a valid hourly rate")
    .refine(
      (value) => value === "" || Number(value) <= 1000000,
      "Hourly rate cannot exceed 1,000,000"
    ),
  currency: z.string().trim().regex(/^[A-Za-z]{3}$/, "Use a 3-letter currency code"),
  languages: z.string(),
  location: z.string().trim().max(120),
  availability: z.enum(["available", "limited", "unavailable"]),
  profilePictureUrl: optionalUrl,
  coverImageUrl: optionalUrl,
  website: optionalUrl,
  linkedIn: optionalUrl,
  github: optionalUrl,
  visibility: z.enum(["public", "private"]),
  showEmail: z.boolean(),
});
