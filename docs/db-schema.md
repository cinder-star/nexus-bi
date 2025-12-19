# Sales CRM Database Overview

This schema powers the Nexus BI sales CRM experience. It is designed for pipeline analytics, win-rate diagnostics, product mix reporting, and engagement tracking.

## Tables

- **users** — Sales reps and managers who own accounts, opportunities, and activities.
- **accounts** — Customer organizations with tier, region, industry, and revenue signals.
- **contacts** — People at each account for engagement tracking.
- **opportunities** — Deals moving through the pipeline with stage, status, probability, and expected/actual close dates.
- **opportunity_line_items** — Products and pricing attached to each deal for revenue and margin analysis.
- **products** — SKU catalog with price and cost.
- **activities** — Calls, emails, meetings, demos, and tasks tied to accounts (and optionally contacts/opportunities).
- **subscriptions** — ARR/MRR, renewal dates, and billing cadence per account.
- **invoices** — Billing documents linked to subscriptions.
- **payments** — Collections against invoices with status/method.

## Relationships

- `accounts.owner_id -> users.id`
- `contacts.account_id -> accounts.id`
- `opportunities.account_id -> accounts.id`
- `opportunities.owner_id -> users.id`
- `opportunity_line_items.opportunity_id -> opportunities.id`
- `opportunity_line_items.product_id -> products.id`
- `activities.account_id -> accounts.id`
- `activities.contact_id -> contacts.id (nullable)`
- `activities.opportunity_id -> opportunities.id (nullable)`
- `subscriptions.account_id -> accounts.id`
- `subscriptions.owner_id -> users.id`
- `invoices.subscription_id -> subscriptions.id`
- `payments.invoice_id -> invoices.id`

## Drizzle Examples

```ts
// Pipeline by stage (open + won)
const pipelineByStage = await db
  .select({
    stage: opportunities.stage,
    openPipeline: sql`SUM(CASE WHEN ${opportunities.status} = 'open' THEN ${opportunities.amount} ELSE 0 END)`.as(
      "open_pipeline",
    ),
    won: sql`SUM(CASE WHEN ${opportunities.status} = 'won' THEN ${opportunities.amount} ELSE 0 END)`.as("won"),
  })
  .from(opportunities)
  .groupBy(opportunities.stage)

// Win rate by segment (account tier)
const winRateByTier = await db
  .select({
    tier: accounts.tier,
    won: sql`SUM(CASE WHEN ${opportunities.status} = 'won' THEN ${opportunities.amount} ELSE 0 END)`.as("won"),
    pipeline: sum(opportunities.amount),
    winRate: sql`ROUND(SUM(CASE WHEN ${opportunities.status} = 'won' THEN ${opportunities.amount} ELSE 0 END) / NULLIF(SUM(${opportunities.amount}), 0) * 100, 1)`.as(
      "win_rate",
    ),
  })
  .from(opportunities)
  .innerJoin(accounts, eq(opportunities.accountId, accounts.id))
  .groupBy(accounts.tier)

// Product mix for closed-won deals
const productMix = await db
  .select({
    product: products.name,
    revenue: sum(opportunityLineItems.lineAmount),
  })
  .from(opportunityLineItems)
  .innerJoin(opportunities, eq(opportunityLineItems.opportunityId, opportunities.id))
  .innerJoin(products, eq(opportunityLineItems.productId, products.id))
  .where(eq(opportunities.status, "won"))
  .groupBy(products.name)
  .orderBy(desc(sum(opportunityLineItems.lineAmount)))
```

## Notes for AI

- Prefer Drizzle ORM query builder snippets over raw SQL.
- Dates are stored with timezone; close dates live on `opportunities`.
- Revenue lives in `opportunity_line_items.line_amount`; `opportunities.amount` is the deal total.
- Stage progression is tracked via `opportunities.stage` and `status`; use both for funnel math.
