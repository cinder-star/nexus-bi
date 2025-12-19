// Sample data for the visualization layer (derived from the CRM schema)
export const revenueData = [
  { month: "Jan", revenue: 1820000, deals: 12, customers: 7 },
  { month: "Feb", revenue: 1960000, deals: 14, customers: 8 },
  { month: "Mar", revenue: 2140000, deals: 15, customers: 9 },
  { month: "Apr", revenue: 2350000, deals: 17, customers: 10 },
  { month: "May", revenue: 2480000, deals: 18, customers: 11 },
  { month: "Jun", revenue: 2675000, deals: 19, customers: 12 },
  { month: "Jul", revenue: 2810000, deals: 20, customers: 13 },
  { month: "Aug", revenue: 2975000, deals: 21, customers: 13 },
  { month: "Sep", revenue: 3120000, deals: 22, customers: 14 },
  { month: "Oct", revenue: 3365000, deals: 23, customers: 15 },
  { month: "Nov", revenue: 3520000, deals: 25, customers: 16 },
  { month: "Dec", revenue: 3780000, deals: 26, customers: 17 },
]

export const regionData = [
  { region: "North America", revenue: 1865000, percentage: 44 },
  { region: "Europe", revenue: 1210000, percentage: 28 },
  { region: "Asia Pacific", revenue: 820000, percentage: 19 },
  { region: "Latin America", revenue: 260000, percentage: 6 },
  { region: "Middle East", revenue: 160000, percentage: 3 },
]

export const productPerformance = [
  { name: "CRM Platform", revenue: 1425000, units: 7, margin: 68 },
  { name: "Revenue Workspace", revenue: 840000, units: 6, margin: 62 },
  { name: "Automation Suite", revenue: 710000, units: 5, margin: 58 },
  { name: "AI Forecasting", revenue: 520000, units: 4, margin: 64 },
  { name: "Data Connectors", revenue: 285000, units: 15, margin: 48 },
]

export const customerMetrics = [
  { tier: "Enterprise", count: 32, revenue: 1865000, avgValue: 58300 },
  { tier: "Commercial", count: 64, revenue: 1420000, avgValue: 22190 },
  { tier: "SMB", count: 110, revenue: 620000, avgValue: 5636 },
]

export const topCustomers = [
  { id: 1, name: "Acme Corporation", company: "Acme Corp", revenue: 1251000, deals: 6, tier: "Enterprise" },
  { id: 2, name: "GlobalTech", company: "GlobalTech", revenue: 976500, deals: 5, tier: "Enterprise" },
  { id: 3, name: "CloudFirst", company: "CloudFirst", revenue: 616800, deals: 4, tier: "Commercial" },
  { id: 4, name: "Nexus Systems", company: "Nexus", revenue: 420000, deals: 3, tier: "Commercial" },
  { id: 5, name: "BrightHealth", company: "BrightHealth", revenue: 340000, deals: 2, tier: "SMB" },
]

export const kpiData = {
  closedWonRevenue: 2228800,
  revenueGrowth: 18.4,
  activeAccounts: 7,
  accountGrowth: 12.5,
  averageDealValue: 310000,
  avgDealGrowth: 6.2,
  winRate: 28.5,
  winRateDelta: 2.1,
}
