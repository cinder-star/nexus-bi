import {
  boolean,
  date,
  index,
  integer,
  numeric,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core"
import { relations } from "drizzle-orm"

export const accountTierEnum = pgEnum("account_tier", ["enterprise", "commercial", "smb"])
export const accountStatusEnum = pgEnum("account_status", ["prospect", "customer", "churned"])
export const pipelineStageEnum = pgEnum("pipeline_stage", [
  "qualification",
  "discovery",
  "proposal",
  "negotiation",
  "closed_won",
  "closed_lost",
])
export const opportunityStatusEnum = pgEnum("opportunity_status", ["open", "won", "lost"])
export const activityTypeEnum = pgEnum("activity_type", ["call", "email", "meeting", "demo", "task"])
export const activityStatusEnum = pgEnum("activity_status", ["scheduled", "completed", "cancelled", "deferred"])
export const subscriptionStatusEnum = pgEnum("subscription_status", [
  "trial",
  "active",
  "past_due",
  "cancelled",
  "expired",
])
export const billingPeriodEnum = pgEnum("billing_period", ["monthly", "annual"])
export const invoiceStatusEnum = pgEnum("invoice_status", ["open", "paid", "void", "refunded"])
export const paymentStatusEnum = pgEnum("payment_status", ["pending", "completed", "failed"])
export const paymentMethodEnum = pgEnum("payment_method", ["card", "ach", "wire", "check"])

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  fullName: varchar("full_name", { length: 200 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  role: varchar("role", { length: 120 }).notNull().default("account_executive"),
  team: varchar("team", { length: 120 }).notNull().default("commercial"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
})

export const accounts = pgTable(
  "accounts",
  {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 255 }).notNull(),
    industry: varchar("industry", { length: 120 }).notNull(),
    region: varchar("region", { length: 80 }).notNull(),
    tier: accountTierEnum("tier").notNull().default("commercial"),
    status: accountStatusEnum("status").notNull().default("prospect"),
    annualRevenue: numeric("annual_revenue", { precision: 12, scale: 2 }),
    employeeCount: integer("employee_count"),
    ownerId: integer("owner_id").references(() => users.id),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    nameIdx: index("accounts_name_idx").on(table.name),
    ownerIdx: index("accounts_owner_idx").on(table.ownerId),
  }),
)

export const contacts = pgTable(
  "contacts",
  {
    id: serial("id").primaryKey(),
    accountId: integer("account_id")
      .notNull()
      .references(() => accounts.id, { onDelete: "cascade" }),
    fullName: varchar("full_name", { length: 200 }).notNull(),
    title: varchar("title", { length: 150 }),
    email: varchar("email", { length: 255 }).notNull(),
    phone: varchar("phone", { length: 50 }),
    lifecycleStage: varchar("lifecycle_stage", { length: 80 }).default("prospect"),
    ownerId: integer("owner_id").references(() => users.id),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    accountIdx: index("contacts_account_idx").on(table.accountId),
    ownerIdx: index("contacts_owner_idx").on(table.ownerId),
    emailIdx: index("contacts_email_idx").on(table.email),
  }),
)

export const products = pgTable(
  "products",
  {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 255 }).notNull(),
    sku: varchar("sku", { length: 80 }).notNull(),
    category: varchar("category", { length: 120 }).notNull(),
    price: numeric("price", { precision: 12, scale: 2 }).notNull(),
    cost: numeric("cost", { precision: 12, scale: 2 }).notNull(),
    isActive: boolean("is_active").default(true).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    skuIdx: index("products_sku_idx").on(table.sku),
    categoryIdx: index("products_category_idx").on(table.category),
  }),
)

export const opportunities = pgTable(
  "opportunities",
  {
    id: serial("id").primaryKey(),
    accountId: integer("account_id")
      .notNull()
      .references(() => accounts.id, { onDelete: "cascade" }),
    ownerId: integer("owner_id").references(() => users.id),
    name: varchar("name", { length: 255 }).notNull(),
    stage: pipelineStageEnum("stage").notNull().default("qualification"),
    status: opportunityStatusEnum("status").notNull().default("open"),
    amount: numeric("amount", { precision: 12, scale: 2 }).notNull(),
    probability: integer("probability").notNull().default(25),
    expectedCloseDate: date("expected_close_date"),
    closeDate: date("close_date"),
    source: varchar("source", { length: 120 }).default("inbound"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    accountIdx: index("opportunities_account_idx").on(table.accountId),
    ownerIdx: index("opportunities_owner_idx").on(table.ownerId),
    stageIdx: index("opportunities_stage_idx").on(table.stage),
  }),
)

export const opportunityLineItems = pgTable(
  "opportunity_line_items",
  {
    id: serial("id").primaryKey(),
    opportunityId: integer("opportunity_id")
      .notNull()
      .references(() => opportunities.id, { onDelete: "cascade" }),
    productId: integer("product_id")
      .notNull()
      .references(() => products.id),
    quantity: integer("quantity").notNull().default(1),
    unitPrice: numeric("unit_price", { precision: 12, scale: 2 }).notNull(),
    discountPct: numeric("discount_pct", { precision: 5, scale: 2 }).notNull().default("0"),
    lineAmount: numeric("line_amount", { precision: 12, scale: 2 }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    opportunityIdx: index("oli_opportunity_idx").on(table.opportunityId),
    productIdx: index("oli_product_idx").on(table.productId),
  }),
)

export const activities = pgTable(
  "activities",
  {
    id: serial("id").primaryKey(),
    accountId: integer("account_id")
      .notNull()
      .references(() => accounts.id, { onDelete: "cascade" }),
    contactId: integer("contact_id").references(() => contacts.id, { onDelete: "set null" }),
    opportunityId: integer("opportunity_id").references(() => opportunities.id, { onDelete: "set null" }),
    ownerId: integer("owner_id").references(() => users.id),
    type: activityTypeEnum("type").notNull().default("call"),
    subject: text("subject"),
    status: activityStatusEnum("status").notNull().default("scheduled"),
    dueDate: timestamp("due_date", { withTimezone: true }),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    accountIdx: index("activities_account_idx").on(table.accountId),
    ownerIdx: index("activities_owner_idx").on(table.ownerId),
    typeIdx: index("activities_type_idx").on(table.type),
  }),
)

export const subscriptions = pgTable(
  "subscriptions",
  {
    id: serial("id").primaryKey(),
    accountId: integer("account_id")
      .notNull()
      .references(() => accounts.id, { onDelete: "cascade" }),
    ownerId: integer("owner_id").references(() => users.id),
    status: subscriptionStatusEnum("status").notNull().default("trial"),
    billingPeriod: billingPeriodEnum("billing_period").notNull().default("annual"),
    arr: numeric("arr", { precision: 12, scale: 2 }).notNull(),
    mrr: numeric("mrr", { precision: 12, scale: 2 }).notNull(),
    startDate: date("start_date").notNull(),
    endDate: date("end_date"),
    renewalDate: date("renewal_date"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    accountIdx: index("subscriptions_account_idx").on(table.accountId),
    statusIdx: index("subscriptions_status_idx").on(table.status),
  }),
)

export const invoices = pgTable(
  "invoices",
  {
    id: serial("id").primaryKey(),
    subscriptionId: integer("subscription_id")
      .notNull()
      .references(() => subscriptions.id, { onDelete: "cascade" }),
    amount: numeric("amount", { precision: 12, scale: 2 }).notNull(),
    status: invoiceStatusEnum("status").notNull().default("open"),
    invoiceDate: date("invoice_date").notNull(),
    dueDate: date("due_date").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    subscriptionIdx: index("invoices_subscription_idx").on(table.subscriptionId),
    statusIdx: index("invoices_status_idx").on(table.status),
  }),
)

export const payments = pgTable(
  "payments",
  {
    id: serial("id").primaryKey(),
    invoiceId: integer("invoice_id")
      .notNull()
      .references(() => invoices.id, { onDelete: "cascade" }),
    amount: numeric("amount", { precision: 12, scale: 2 }).notNull(),
    status: paymentStatusEnum("status").notNull().default("pending"),
    method: paymentMethodEnum("method").notNull().default("card"),
    paidAt: timestamp("paid_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    invoiceIdx: index("payments_invoice_idx").on(table.invoiceId),
    statusIdx: index("payments_status_idx").on(table.status),
  }),
)

export const usersRelations = relations(users, ({ many }) => ({
  accounts: many(accounts),
  contacts: many(contacts),
  opportunities: many(opportunities),
  activities: many(activities),
  subscriptions: many(subscriptions),
}))

export const accountsRelations = relations(accounts, ({ many, one }) => ({
  owner: one(users, {
    fields: [accounts.ownerId],
    references: [users.id],
  }),
  contacts: many(contacts),
  opportunities: many(opportunities),
  activities: many(activities),
  subscriptions: many(subscriptions),
}))

export const contactsRelations = relations(contacts, ({ one, many }) => ({
  account: one(accounts, {
    fields: [contacts.accountId],
    references: [accounts.id],
  }),
  owner: one(users, {
    fields: [contacts.ownerId],
    references: [users.id],
  }),
  activities: many(activities),
}))

export const productsRelations = relations(products, ({ many }) => ({
  lineItems: many(opportunityLineItems),
}))

export const opportunitiesRelations = relations(opportunities, ({ one, many }) => ({
  account: one(accounts, {
    fields: [opportunities.accountId],
    references: [accounts.id],
  }),
  owner: one(users, {
    fields: [opportunities.ownerId],
    references: [users.id],
  }),
  lineItems: many(opportunityLineItems),
  activities: many(activities),
}))

export const opportunityLineItemsRelations = relations(opportunityLineItems, ({ one }) => ({
  opportunity: one(opportunities, {
    fields: [opportunityLineItems.opportunityId],
    references: [opportunities.id],
  }),
  product: one(products, {
    fields: [opportunityLineItems.productId],
    references: [products.id],
  }),
}))

export const activitiesRelations = relations(activities, ({ one }) => ({
  account: one(accounts, {
    fields: [activities.accountId],
    references: [accounts.id],
  }),
  contact: one(contacts, {
    fields: [activities.contactId],
    references: [contacts.id],
  }),
  opportunity: one(opportunities, {
    fields: [activities.opportunityId],
    references: [opportunities.id],
  }),
  owner: one(users, {
    fields: [activities.ownerId],
    references: [users.id],
  }),
}))

export const subscriptionsRelations = relations(subscriptions, ({ one, many }) => ({
  account: one(accounts, {
    fields: [subscriptions.accountId],
    references: [accounts.id],
  }),
  owner: one(users, {
    fields: [subscriptions.ownerId],
    references: [users.id],
  }),
  invoices: many(invoices),
}))

export const invoicesRelations = relations(invoices, ({ one, many }) => ({
  subscription: one(subscriptions, {
    fields: [invoices.subscriptionId],
    references: [subscriptions.id],
  }),
  payments: many(payments),
}))

export const paymentsRelations = relations(payments, ({ one }) => ({
  invoice: one(invoices, {
    fields: [payments.invoiceId],
    references: [invoices.id],
  }),
}))

export type Account = typeof accounts.$inferSelect
export type Contact = typeof contacts.$inferSelect
export type Product = typeof products.$inferSelect
export type Opportunity = typeof opportunities.$inferSelect
