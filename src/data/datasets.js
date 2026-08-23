// Representative datasets used in the live interactive project visualizations.
// Numbers are illustrative for portfolio storytelling, not raw production data.

// ── E-Commerce: Checkout Funnel ────────────────────────────────────
export const checkoutFunnel = [
  { stage: 'Browse / PDP',   users: 340000, color: '#ff7a2e' },
  { stage: 'Add to Cart',    users: 142800, color: '#ffd23f' },
  { stage: 'Begin Checkout', users: 89250,  color: '#9fe5c8' },
  { stage: 'Shipping Info',  users: 62475,  color: '#1e5fc7' },
  { stage: 'Payment',        users: 43733,  color: '#ff8fab' },
  { stage: 'Confirmation',   users: 37723,  color: '#3e2f5b' },
];

export const abandonReasons = [
  { reason: 'Unexpected shipping cost', mobile: 38, desktop: 26 },
  { reason: 'Account creation required', mobile: 24, desktop: 14 },
  { reason: 'Checkout too complex',      mobile: 22, desktop: 11 },
  { reason: "Didn't trust payment",      mobile: 18, desktop: 16 },
  { reason: 'Found better price',        mobile: 12, desktop: 19 },
  { reason: 'Page errors / slow load',   mobile: 16, desktop: 6 },
];

// ── Marketing: Campaign ROI ────────────────────────────────────────
export const channelROAS = [
  { channel: 'Google Ads', spend: 840, conversions: 3200, revenue: 1260, roas: 1.50 },
  { channel: 'Meta Ads',  spend: 620, conversions: 1800, revenue: 434,  roas: 0.70 },
  { channel: 'Email',     spend: 180, conversions: 2400, revenue: 720,  roas: 4.00 },
  { channel: 'Organic',   spend: 320, conversions: 2100, revenue: 840,  roas: 2.63 },
  { channel: 'Referral',  spend: 440, conversions: 900,  revenue: 288,  roas: 0.65 },
];

export const marketingTrend = [
  { month: 'Jan', spend: 180, conversions: 720 },
  { month: 'Feb', spend: 195, conversions: 780 },
  { month: 'Mar', spend: 210, conversions: 860 },
  { month: 'Apr', spend: 200, conversions: 840 },
  { month: 'May', spend: 220, conversions: 920 },
  { month: 'Jun', spend: 240, conversions: 1010 },
  { month: 'Jul', spend: 230, conversions: 980 },
  { month: 'Aug', spend: 250, conversions: 1080 },
  { month: 'Sep', spend: 260, conversions: 1140 },
  { month: 'Oct', spend: 270, conversions: 1200 },
  { month: 'Nov', spend: 310, conversions: 1420 },
  { month: 'Dec', spend: 340, conversions: 1550 },
];

// ── Health Inequality (kept from original) ─────────────────────────
export const inequalityRegions = [
  { region: 'Inner Sydney',    gpAccess: 92, hospitalDist: 4,  remoteness: 1, lifeExp: 84.3 },
  { region: 'Western Sydney',  gpAccess: 71, hospitalDist: 12, remoteness: 1, lifeExp: 81.7 },
  { region: 'Central Coast',   gpAccess: 68, hospitalDist: 18, remoteness: 2, lifeExp: 81.2 },
  { region: 'Newcastle',       gpAccess: 78, hospitalDist: 8,  remoteness: 1, lifeExp: 82.4 },
  { region: 'Riverina',        gpAccess: 52, hospitalDist: 38, remoteness: 3, lifeExp: 79.6 },
  { region: 'Far West NSW',    gpAccess: 34, hospitalDist: 96, remoteness: 5, lifeExp: 76.4 },
  { region: 'Northern Rivers', gpAccess: 61, hospitalDist: 22, remoteness: 3, lifeExp: 80.8 },
  { region: 'New England',     gpAccess: 48, hospitalDist: 44, remoteness: 4, lifeExp: 78.9 },
];

// ── Finance: Revenue Forecast ──────────────────────────────────────
export const revenueData = [
  { month: 'Jan 24', actual: 820 },
  { month: 'Feb 24', actual: 845 },
  { month: 'Mar 24', actual: 890 },
  { month: 'Apr 24', actual: 862 },
  { month: 'May 24', actual: 910 },
  { month: 'Jun 24', actual: 948 },
  { month: 'Jul 24', actual: 935 },
  { month: 'Aug 24', actual: 980 },
  { month: 'Sep 24', actual: 1020 },
  { month: 'Oct 24', actual: 1055 },
  { month: 'Nov 24', actual: 1090 },
  { month: 'Dec 24', actual: 1140 },
  // Forecast period
  { month: 'Jan 25', bear: 1080, base: 1170, bull: 1260 },
  { month: 'Feb 25', bear: 1060, base: 1200, bull: 1340 },
  { month: 'Mar 25', bear: 1040, base: 1235, bull: 1420 },
  { month: 'Apr 25', bear: 1020, base: 1270, bull: 1510 },
  { month: 'May 25', bear: 1000, base: 1310, bull: 1600 },
  { month: 'Jun 25', bear: 985,  base: 1350, bull: 1690 },
];

export const scenarioKPIs = {
  bear: { label: 'Bear', revenue: '$6.19M', growth: '-3.2%', margin: '18.4%', color: '#ff8fab' },
  base: { label: 'Base', revenue: '$7.54M', growth: '+8.1%', margin: '22.6%', color: '#1e5fc7' },
  bull: { label: 'Bull', revenue: '$9.12M', growth: '+21.4%', margin: '26.8%', color: '#9fe5c8' },
};

// ── Supply Chain: Delivery Performance ──────────────────────────────
export const delayCauses = [
  { cause: 'Warehouse processing',  pct: 31, detail: 'Picking and packing bottlenecks at Hub A and Hub C during peak hours. Staffing gaps on Monday and Friday shifts.' },
  { cause: 'Carrier transit delays', pct: 24, detail: 'Regional carrier SLA breaches concentrated on interstate routes. 3PL performance varies significantly by corridor.' },
  { cause: 'Weather disruptions',    pct: 14, detail: 'Seasonal storms in Q1 and Q3 impacting coastal routes. Largely unavoidable but can be anticipated with better planning.' },
  { cause: 'Address / access issues', pct: 12, detail: 'Incomplete addresses and gated communities causing failed first-attempt deliveries. 8% of these are repeat offenders.' },
  { cause: 'Stock availability',     pct: 11, detail: 'Back-ordered items held shipments. Cross-dock delays when splitting multi-SKU orders across warehouses.' },
  { cause: 'System / data errors',   pct: 8,  detail: 'Mislabeled parcels, duplicate tracking numbers, and API sync failures between the WMS and TMS.' },
];

export const onTimeTrend = [
  { month: 'Jan', rate: 78.2 },
  { month: 'Feb', rate: 79.5 },
  { month: 'Mar', rate: 77.8 },
  { month: 'Apr', rate: 81.2 },
  { month: 'May', rate: 83.6 },
  { month: 'Jun', rate: 82.9 },
  { month: 'Jul', rate: 85.4 },
  { month: 'Aug', rate: 87.1 },
  { month: 'Sep', rate: 88.8 },
  { month: 'Oct', rate: 89.5 },
  { month: 'Nov', rate: 90.2 },
  { month: 'Dec', rate: 91.3 },
];

// ── SaaS: User Journey ─────────────────────────────────────────────
export const userJourney = [
  { stage: 'Signup',              users: 52000, color: '#ff7a2e' },
  { stage: 'Onboarding complete', users: 38480, color: '#ffd23f' },
  { stage: 'First value action',  users: 25397, color: '#9fe5c8' },
  { stage: 'Habit (3+ sessions)', users: 16508, color: '#1e5fc7' },
  { stage: 'Upgrade to paid',     users: 6604,  color: '#ff8fab' },
];

export const journeyTiming = [
  { step: 'Signup → Onboarding',       median: 8,  p25: 3,  p75: 22,  unit: 'min' },
  { step: 'Onboarding → First Action', median: 34, p25: 8,  p75: 101, unit: 'hrs' },
  { step: 'First Action → Habit',      median: 12, p25: 5,  p75: 24,  unit: 'days' },
  { step: 'Habit → Upgrade',           median: 28, p25: 14, p75: 52,  unit: 'days' },
];
