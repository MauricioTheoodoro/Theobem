import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const proposalLeads = sqliteTable("proposal_leads", {
  id: text("id").primaryKey(),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  units: integer("units").notNull(),
  residents: integer("residents"),
  space: text("space").notNull(),
  city: text("city").notNull(),
  condominium: text("condominium").notNull(),
  contactName: text("contact_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  administrator: text("administrator"),
  preferredTime: text("preferred_time"),
  consent: integer("consent", { mode: "boolean" }).notNull(),
  notificationStatus: text("notification_status").notNull().default("pending"),
});
