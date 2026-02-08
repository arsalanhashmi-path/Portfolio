"use node";
import { action } from "./_generated/server";
import { v } from "convex/values";
import { Resend } from "resend";

declare const process: any;

export const send = action({
  args: {
    name: v.string(),
    email: v.optional(v.string()), // User's email (optional, for reply-to)
    subject: v.string(),
    message: v.string(),
  },
  handler: async (_ctx, args) => {
    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    
    if (!RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY is not set in environment variables");
    }

    const resend = new Resend(RESEND_API_KEY);

    try {
      const { data, error } = await resend.emails.send({
        from: "Portfolio <onboarding@resend.dev>", // Default Resend testing domain
        to: ["arsalanhashmi@pathsystem.org"], // Your email
        subject: `[Portfolio Inquiry] ${args.subject}`,
        replyTo: args.email,
        text: `
Name: ${args.name}
Email: ${args.email || "Not provided"}

Message:
${args.message}
        `,
      });

      if (error) {
        throw new Error(`Resend error: ${error.message}`);
      }

      return { success: true, id: data?.id };
    } catch (err: any) {
      console.error("Failed to send email:", err);
      throw new Error(`Failed to send email: ${err.message}`);
    }
  },
});
