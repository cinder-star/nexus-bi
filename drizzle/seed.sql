-- Seed data for the sales CRM schema

-- Users (sales team)
INSERT INTO users (id, full_name, email, role, team) VALUES
  (1, 'Ava Martinez', 'ava.martinez@example.com', 'account_executive', 'enterprise'),
  (2, 'Noah Chen', 'noah.chen@example.com', 'account_executive', 'commercial'),
  (3, 'Liam Patel', 'liam.patel@example.com', 'sales_manager', 'commercial');

-- Accounts
INSERT INTO accounts (id, name, industry, region, tier, status, annual_revenue, employee_count, owner_id, created_at, updated_at) VALUES
  (1, 'Acme Corporation', 'Manufacturing', 'North America', 'enterprise', 'customer', 850000000, 12000, 1, NOW() - INTERVAL '240 days', NOW()),
  (2, 'GlobalTech', 'Technology', 'Europe', 'enterprise', 'customer', 620000000, 8000, 1, NOW() - INTERVAL '200 days', NOW()),
  (3, 'Nexus Systems', 'Technology', 'North America', 'commercial', 'customer', 240000000, 2200, 2, NOW() - INTERVAL '180 days', NOW()),
  (4, 'DataFlow Ltd', 'Logistics', 'Asia Pacific', 'commercial', 'prospect', 120000000, 1400, 2, NOW() - INTERVAL '140 days', NOW()),
  (5, 'CloudFirst', 'Cloud', 'North America', 'commercial', 'customer', 180000000, 950, 2, NOW() - INTERVAL '130 days', NOW()),
  (6, 'SolarEdge', 'Energy', 'Europe', 'smb', 'prospect', 45000000, 380, 1, NOW() - INTERVAL '90 days', NOW()),
  (7, 'BrightHealth', 'Healthcare', 'North America', 'smb', 'customer', 75000000, 420, 3, NOW() - INTERVAL '80 days', NOW()),
  (8, 'Mercury Retail', 'Retail', 'Latin America', 'commercial', 'prospect', 52000000, 650, 3, NOW() - INTERVAL '60 days', NOW());

-- Contacts
INSERT INTO contacts (id, account_id, full_name, title, email, phone, lifecycle_stage, owner_id, created_at) VALUES
  (1, 1, 'Jenna Ruiz', 'VP Operations', 'jenna.ruiz@acme.com', '555-101-1101', 'opportunity', 1, NOW() - INTERVAL '120 days'),
  (2, 1, 'Marcus Reed', 'Director IT', 'marcus.reed@acme.com', '555-101-2233', 'customer', 1, NOW() - INTERVAL '110 days'),
  (3, 2, 'Sofia Klein', 'CIO', 'sofia.klein@globaltech.com', '555-202-3322', 'opportunity', 1, NOW() - INTERVAL '90 days'),
  (4, 3, 'Taylor Kim', 'Head of Data', 'taylor.kim@nexus.com', '555-303-5566', 'customer', 2, NOW() - INTERVAL '85 days'),
  (5, 4, 'Ishan Verma', 'Operations Lead', 'ishan.verma@dataflow.com', '555-404-6677', 'lead', 2, NOW() - INTERVAL '60 days'),
  (6, 6, 'Priya Singh', 'VP Product', 'priya.singh@cloudfirst.com', '555-505-7788', 'customer', 2, NOW() - INTERVAL '50 days'),
  (7, 6, 'Leo Bianchi', 'CTO', 'leo.bianchi@solaredge.com', '555-606-8899', 'mql', 1, NOW() - INTERVAL '40 days'),
  (8, 7, 'Hannah Ortiz', 'Director IT', 'hannah.ortiz@brighthealth.com', '555-707-9900', 'customer', 3, NOW() - INTERVAL '35 days'),
  (9, 8, 'Carlos Diaz', 'VP Strategy', 'carlos.diaz@mercury.com', '555-808-2211', 'mql', 3, NOW() - INTERVAL '25 days');

-- Products
INSERT INTO products (id, name, sku, category, price, cost, is_active, created_at) VALUES
  (1, 'CRM Platform', 'CRM-PLAT', 'Platform', 32000, 9000, true, NOW() - INTERVAL '220 days'),
  (2, 'Revenue Workspace', 'CRM-WS', 'Add-on', 12000, 3500, true, NOW() - INTERVAL '180 days'),
  (3, 'Automation Suite', 'CRM-AUTO', 'Automation', 18000, 4200, true, NOW() - INTERVAL '160 days'),
  (4, 'AI Forecasting', 'CRM-AI', 'AI', 14000, 5000, true, NOW() - INTERVAL '140 days'),
  (5, 'Data Connectors', 'CRM-DATA', 'Integration', 8000, 2400, true, NOW() - INTERVAL '120 days');

-- Opportunities
INSERT INTO opportunities (id, account_id, owner_id, name, stage, status, amount, probability, expected_close_date, close_date, source, created_at, updated_at) VALUES
  (1, 1, 1, 'Acme - Platform Expansion', 'closed_won', 'won', 1251000, 100, NOW() - INTERVAL '10 days', NOW() - INTERVAL '8 days', 'upsell', NOW() - INTERVAL '90 days', NOW() - INTERVAL '8 days'),
  (2, 2, 1, 'GlobalTech - New Logo', 'negotiation', 'open', 976500, 60, NOW() + INTERVAL '15 days', NULL, 'outbound', NOW() - INTERVAL '70 days', NOW() - INTERVAL '1 days'),
  (3, 3, 2, 'Nexus - AI Forecasting', 'proposal', 'open', 420000, 45, NOW() + INTERVAL '25 days', NULL, 'inbound', NOW() - INTERVAL '50 days', NOW() - INTERVAL '2 days'),
  (4, 4, 2, 'DataFlow - Automation Pilot', 'discovery', 'open', 210000, 35, NOW() + INTERVAL '40 days', NULL, 'partner', NOW() - INTERVAL '40 days', NOW() - INTERVAL '1 days'),
  (5, 5, 2, 'CloudFirst - Workspace Expansion', 'closed_won', 'won', 616800, 100, NOW() - INTERVAL '30 days', NOW() - INTERVAL '28 days', 'upsell', NOW() - INTERVAL '80 days', NOW() - INTERVAL '28 days'),
  (6, 6, 1, 'SolarEdge - New Logo', 'qualification', 'open', 187000, 20, NOW() + INTERVAL '55 days', NULL, 'outbound', NOW() - INTERVAL '25 days', NOW() - INTERVAL '1 days');

-- Opportunity line items
INSERT INTO opportunity_line_items (id, opportunity_id, product_id, quantity, unit_price, discount_pct, line_amount, created_at) VALUES
  (1, 1, 1, 1, 700000, 5, 665000, NOW() - INTERVAL '85 days'),
  (2, 2, 1, 1, 200000, 0, 200000, NOW() - INTERVAL '85 days'),
  (3, 3, 1, 1, 180000, 0, 180000, NOW() - INTERVAL '85 days'),
  (4, 4, 1, 1, 140000, 0, 140000, NOW() - INTERVAL '85 days'),
  (5, 5, 3, 1, 22000, 0, 66000, NOW() - INTERVAL '85 days'),
  (6, 1, 1, 1, 550000, 5, 522500, NOW() - INTERVAL '65 days'),
  (7, 2, 1, 1, 250000, 0, 250000, NOW() - INTERVAL '65 days'),
  (8, 4, 1, 1, 180000, 0, 180000, NOW() - INTERVAL '65 days'),
  (9, 5, 2, 1, 12000, 0, 24000, NOW() - INTERVAL '65 days'),
  (10, 4, 1, 1, 140000, 0, 140000, NOW() - INTERVAL '45 days'),
  (11, 2, 1, 1, 120000, 0, 120000, NOW() - INTERVAL '45 days'),
  (12, 3, 1, 1, 160000, 0, 160000, NOW() - INTERVAL '45 days'),
  (13, 3, 1, 1, 150000, 0, 150000, NOW() - INTERVAL '35 days'),
  (14, 5, 2, 1, 30000, 0, 60000, NOW() - INTERVAL '35 days'),
  (15, 1, 1, 1, 400000, 5, 380000, NOW() - INTERVAL '75 days'),
  (16, 2, 2, 1, 120000, 8, 220800, NOW() - INTERVAL '75 days'),
  (17, 5, 2, 1, 8000, 0, 16000, NOW() - INTERVAL '75 days'),
  (18, 1, 1, 1, 220000, 15, 187000, NOW() - INTERVAL '15 days'),
  (19, 1, 1, 1, 200000, 0, 200000, NOW() - INTERVAL '50 days'),
  (20, 2, 1, 1, 140000, 0, 140000, NOW() - INTERVAL '50 days'),
  (21, 3, 1, 1, 180000, 5, 171000, NOW() - INTERVAL '18 days'),
  (22, 5, 2, 1, 20000, 0, 40000, NOW() - INTERVAL '18 days'),
  (23, 2, 1, 1, 50000, 2, 49000, NOW() - INTERVAL '18 days');

-- Activities
INSERT INTO activities (id, account_id, contact_id, opportunity_id, owner_id, type, subject, status, due_date, completed_at, created_at) VALUES
  (1, 1, 1, 1, 1, 'demo', 'Platform expansion demo', 'completed', NOW() - INTERVAL '70 days', NOW() - INTERVAL '70 days', NOW() - INTERVAL '75 days'),
  (2, 2, 1, 1, 1, 'call', 'QBR follow-up', 'completed', NOW() - INTERVAL '15 days', NOW() - INTERVAL '15 days', NOW() - INTERVAL '20 days'),
  (3, 3, 2, 1, 2, 'meeting', 'Commercial terms review', 'completed', NOW() - INTERVAL '5 days', NOW() - INTERVAL '5 days', NOW() - INTERVAL '10 days'),
  (4, 4, 3, 2, 2, 'demo', 'AI forecasting demo', 'completed', NOW() - INTERVAL '7 days', NOW() - INTERVAL '7 days', NOW() - INTERVAL '12 days'),
  (5, 5, 4, 2, 3, 'call', 'Pilot scope discussion', 'scheduled', NOW() + INTERVAL '3 days', NULL, NOW() - INTERVAL '-2 days'),
  (6, 6, 5, 2, 3, 'email', 'Expansion proposal sent', 'completed', NOW() - INTERVAL '-32 days', NOW() - INTERVAL '-32 days', NOW() - INTERVAL '-40 days'),
  (7, 7, 6, 1, 1, 'call', 'Qualification call', 'scheduled', NOW() + INTERVAL '7 days', NULL, NOW() - INTERVAL '3 days'),
  (8, 8, 7, 3, 2, 'meeting', 'Renewal negotiation', 'completed', NOW() - INTERVAL '6 days', NOW() - INTERVAL '6 days', NOW() - INTERVAL '12 days'),
  (9, 8, 8, 3, 3, 'demo', 'Pilot kickoff', 'scheduled', NOW() + INTERVAL '5 days', NULL, NOW() - INTERVAL '1 days');

-- Subscriptions
INSERT INTO subscriptions (id, account_id, owner_id, status, billing_period, arr, mrr, start_date, end_date, renewal_date, created_at, updated_at) VALUES
  (1, 1, 1, 'active', 'annual', 1251000, 104250, NOW() - INTERVAL '300 days', NOW() + INTERVAL '65 days', NOW() + INTERVAL '65 days', NOW() - INTERVAL '300 days', NOW()),
  (2, 1, 1, 'active', 'annual', 976500, 81375, NOW() - INTERVAL '200 days', NOW() + INTERVAL '165 days', NOW() + INTERVAL '165 days', NOW() - INTERVAL '200 days', NOW()),
  (3, 2, 2, 'trial', 'annual', 420000, 35000, NOW() - INTERVAL '50 days', NOW() + INTERVAL '315 days', NOW() + INTERVAL '315 days', NOW() - INTERVAL '50 days', NOW()),
  (4, 2, 2, 'trial', 'annual', 210000, 17500, NOW() - INTERVAL '40 days', NOW() + INTERVAL '325 days', NOW() + INTERVAL '325 days', NOW() - INTERVAL '40 days', NOW()),
  (5, 2, 3, 'active', 'annual', 616800, 51400, NOW() - INTERVAL '180 days', NOW() + INTERVAL '185 days', NOW() + INTERVAL '185 days', NOW() - INTERVAL '180 days', NOW()),
  (6, 1, 3, 'active', 'annual', 187000, 15584, NOW() - INTERVAL '25 days', NOW() + INTERVAL '340 days', NOW() + INTERVAL '340 days', NOW() - INTERVAL '-25 days', NOW()),
  (7, 3, 1, 'active', 'annual', 340000, 28333, NOW() - INTERVAL '60 days', NOW() + INTERVAL '305 days', NOW() + INTERVAL '305 days', NOW() - INTERVAL '60 days', NOW()),
  (8, 3, 2, 'trial', 'annual', 260000, 21666, NOW() - INTERVAL '20 days', NOW() + INTERVAL '345 days', NOW() + INTERVAL '345 days', NOW() - INTERVAL '20 days', NOW());

-- Invoices
INSERT INTO invoices (id, subscription_id, amount, status, invoice_date, due_date, created_at) VALUES
  (1, 1, 1251000, 'paid', NOW() - INTERVAL '55 days', NOW() - INTERVAL '25 days', NOW() - INTERVAL '55 days'),
  (2, 2, 976500, 'open', NOW() - INTERVAL '15 days', NOW() + INTERVAL '15 days', NOW() - INTERVAL '15 days'),
  (3, 3, 420000, 'open', NOW() - INTERVAL '10 days', NOW() + INTERVAL '20 days', NOW() - INTERVAL '10 days'),
  (4, 4, 210000, 'open', NOW() - INTERVAL '5 days', NOW() + INTERVAL '25 days', NOW() - INTERVAL '5 days'),
  (5, 5, 616800, 'paid', NOW() - INTERVAL '40 days', NOW() - INTERVAL '10 days', NOW() - INTERVAL '40 days'),
  (6, 6, 187000, 'open', NOW() - INTERVAL '7 days', NOW() + INTERVAL '23 days', NOW() - INTERVAL '-7 days'),
  (7, 7, 340000, 'paid', NOW() - INTERVAL '3 days', NOW() + INTERVAL '27 days', NOW() - INTERVAL '3 days'),
  (8, 8, 260000, 'open', NOW() - INTERVAL '2 days', NOW() + INTERVAL '28 days', NOW() - INTERVAL '2 days');

-- Payments
INSERT INTO payments (id, invoice_id, amount, status, method, paid_at, created_at) VALUES
  (1, 1, 1251000, 'completed', 'wire', NOW() - INTERVAL '20 days', NOW() - INTERVAL '55 days'),
  (2, 5, 616800, 'completed', 'ach', NOW() - INTERVAL '8 days', NOW() - INTERVAL '40 days'),
  (3, 7, 340000, 'completed', 'card', NOW() - INTERVAL '1 days', NOW() - INTERVAL '3 days');
