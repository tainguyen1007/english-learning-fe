import z from "zod";

export const EnrollSchema = z.object({
  userName: z.string,
  courseName: z.string(),
});
