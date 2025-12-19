export const databaseSchema = {
  name: "sales_crm",
  tables: {
    users: {
      description: "Sales reps and managers responsible for pipeline coverage",
      columns: {
        id: { type: "serial", primary: true, description: "Unique user id" },
        full_name: { type: "varchar(200)", description: "Full name of the rep" },
        email: { type: "varchar(255)", description: "Work email" },
        role: { type: "varchar(120)", description: "Sales role (AE, AM, manager)" },
        team: { type: "varchar(120)", description: "Segment/team assignment" },
        created_at: { type: "timestamptz", description: "Created timestamp" },
      },
    },
    accounts: {
      description: "Company-level customer records",
      columns: {
        id: { type: "serial", primary: true },
        name: { type: "varchar(255)" },
        industry: { type: "varchar(120)" },
        region: { type: "varchar(80)" },
        tier: { type: "account_tier enum", description: "enterprise | commercial | smb" },
        status: { type: "account_status enum", description: "prospect | customer | churned" },
        annual_revenue: { type: "numeric(12,2)", description: "Self-reported revenue" },
        employee_count: { type: "integer" },
        owner_id: { type: "int -> users.id", foreign_key: true },
        created_at: { type: "timestamptz" },
        updated_at: { type: "timestamptz" },
      },
    },
    contacts: {
      description: "People at each account",
      columns: {
        id: { type: "serial", primary: true },
        account_id: { type: "int -> accounts.id", foreign_key: true },
        full_name: { type: "varchar(200)" },
        title: { type: "varchar(150)" },
        email: { type: "varchar(255)" },
        phone: { type: "varchar(50)" },
        lifecycle_stage: { type: "varchar(80)", description: "lead | mql | opportunity | customer" },
        owner_id: { type: "int -> users.id", foreign_key: true },
        created_at: { type: "timestamptz" },
      },
    },
    products: {
      description: "Sellable SKUs with pricing and cost",
      columns: {
        id: { type: "serial", primary: true },
        name: { type: "varchar(255)" },
        sku: { type: "varchar(80)" },
        category: { type: "varchar(120)" },
        price: { type: "numeric(12,2)" },
        cost: { type: "numeric(12,2)" },
        is_active: { type: "boolean" },
        created_at: { type: "timestamptz" },
      },
    },
    opportunities: {
      description: "Deals moving through the pipeline",
      columns: {
        id: { type: "serial", primary: true },
        account_id: { type: "int -> accounts.id", foreign_key: true },
        owner_id: { type: "int -> users.id", foreign_key: true },
        name: { type: "varchar(255)" },
        stage: { type: "pipeline_stage enum", description: "qualification -> closed_won/closed_lost" },
        status: { type: "opportunity_status enum", description: "open | won | lost" },
        amount: { type: "numeric(12,2)" },
        probability: { type: "integer", description: "0-100" },
        expected_close_date: { type: "date" },
        close_date: { type: "date" },
        source: { type: "varchar(120)" },
        created_at: { type: "timestamptz" },
        updated_at: { type: "timestamptz" },
      },
    },
    opportunity_line_items: {
      description: "Products attached to each deal for revenue analysis",
      columns: {
        id: { type: "serial", primary: true },
        opportunity_id: { type: "int -> opportunities.id", foreign_key: true },
        product_id: { type: "int -> products.id", foreign_key: true },
        quantity: { type: "integer" },
        unit_price: { type: "numeric(12,2)" },
        discount_pct: { type: "numeric(5,2)" },
        line_amount: { type: "numeric(12,2)" },
        created_at: { type: "timestamptz" },
      },
    },
    activities: {
      description: "Engagements with accounts, contacts, and deals",
      columns: {
        id: { type: "serial", primary: true },
        account_id: { type: "int -> accounts.id", foreign_key: true },
        contact_id: { type: "int -> contacts.id", foreign_key: true },
        opportunity_id: { type: "int -> opportunities.id", foreign_key: true },
        owner_id: { type: "int -> users.id", foreign_key: true },
        type: { type: "activity_type enum", description: "call | email | meeting | demo | task" },
        subject: { type: "text" },
        status: { type: "activity_status enum", description: "scheduled | completed | cancelled | deferred" },
        due_date: { type: "timestamptz" },
        completed_at: { type: "timestamptz" },
        created_at: { type: "timestamptz" },
      },
    },
    subscriptions: {
      description: "ARR/MRR per account with renewal timing",
      columns: {
        id: { type: "serial", primary: true },
        account_id: { type: "int -> accounts.id", foreign_key: true },
        owner_id: { type: "int -> users.id", foreign_key: true },
        status: { type: "subscription_status enum", description: "trial | active | past_due | cancelled | expired" },
        billing_period: { type: "billing_period enum", description: "monthly | annual" },
        arr: { type: "numeric(12,2)" },
        mrr: { type: "numeric(12,2)" },
        start_date: { type: "date" },
        end_date: { type: "date" },
        renewal_date: { type: "date" },
        created_at: { type: "timestamptz" },
        updated_at: { type: "timestamptz" },
      },
    },
    invoices: {
      description: "Billing documents tied to subscriptions",
      columns: {
        id: { type: "serial", primary: true },
        subscription_id: { type: "int -> subscriptions.id", foreign_key: true },
        amount: { type: "numeric(12,2)" },
        status: { type: "invoice_status enum", description: "open | paid | void | refunded" },
        invoice_date: { type: "date" },
        due_date: { type: "date" },
        created_at: { type: "timestamptz" },
      },
    },
    payments: {
      description: "Cash collection events for invoices",
      columns: {
        id: { type: "serial", primary: true },
        invoice_id: { type: "int -> invoices.id", foreign_key: true },
        amount: { type: "numeric(12,2)" },
        status: { type: "payment_status enum", description: "pending | completed | failed" },
        method: { type: "payment_method enum", description: "card | ach | wire | check" },
        paid_at: { type: "timestamptz" },
        created_at: { type: "timestamptz" },
      },
    },
  },
}

export const schemaExplanation = `
# Sales CRM Analytics Schema

## Purpose
A normalized sales CRM schema optimized for analytics (pipeline, win rates, product mix, regional performance).

## Core Entities
- **users** own accounts, opportunities, and activities.
- **accounts** represent customer organizations with tier, region, and revenue signals.
- **contacts** are people at accounts, useful for engagement and buying committee coverage.
- **opportunities** model pipeline with stage/status/probability for forecasting.
- **opportunity_line_items** attach products and pricing to each deal for ARR and margin reporting.
- **activities** capture engagement across calls/emails/meetings/demos to correlate effort with conversion.
- **products** maintain SKU-level pricing/cost for mix and margin reporting.
- **subscriptions** track ARR/MRR, billing cadence, and renewal dates per account.
- **invoices** and **payments** map billing and cash collection for revenue assurance.

## Key Relationships
- accounts.owner_id -> users.id (book of business)
- contacts.account_id -> accounts.id (people to company)
- opportunities.account_id -> accounts.id, opportunities.owner_id -> users.id (pipeline ownership)
- opportunity_line_items.opportunity_id -> opportunities.id, product_id -> products.id (revenue by SKU)
- activities link to accounts and optionally contacts/opportunities (engagement trail)
- subscriptions.account_id -> accounts.id, invoices.subscription_id -> subscriptions.id, payments.invoice_id -> invoices.id

## Common Analytics Questions
- Pipeline by stage/month/region and expected vs. closed won.
- Win-rate by segment/tier/rep.
- Average sales cycle and stage conversion (stage durations using created_at/close_date).
- Product mix and margin per deal (sum of opportunity_line_items.line_amount).
- Net/expansion revenue with active subscriptions, invoice aging, and collection rates.
- Engagement vs. outcomes (activities per deal vs. probability or win).
`
