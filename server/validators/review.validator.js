
import { z } from "zod";

const validReviewMonth = z
  .string()
  .regex(/^\d{4}-\d{2}-01$/, "Review month must be the first day of a month")
  .refine((value) => {
    const date = new Date(`${value}T00:00:00.000Z`);

    return (
      !Number.isNaN(date.getTime()) &&
      date.toISOString().slice(0, 10) === value
    );
  }, "Please provide a valid review month");

export const createReviewSchema = z.object({
  employeeId: z.string().uuid("Invalid employee ID"),

  reviewMonth: validReviewMonth,

  outputQuality: z.number().int().min(1).max(5),

  attendance: z.number().int().min(1).max(5),

  teamwork: z.number().int().min(1).max(5),

  comment: z
    .string()
    .trim()
    .min(5, "Feedback must contain at least 5 characters")
    .max(2000, "Feedback cannot exceed 2000 characters"),
});
