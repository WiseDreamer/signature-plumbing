import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  messages: defineTable({
    name: v.string(),
    phone: v.string(),
    service: v.string(),
    message: v.string(),
    createdAt: v.number(),
  }),
});
