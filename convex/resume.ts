"use node";
import { action } from "./_generated/server";

export const getResumeUrl = action({
  args: {},
  handler: async (ctx) => {
    // The storage ID of the uploaded resume
    const storageId = "kg2b9251p46en6df7wx34st8t980sx7x";
    const url = await ctx.storage.getUrl(storageId);
    return url;
  },
});
