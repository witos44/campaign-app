export interface Performance {
  id: string;
  campaignId: string;
  spend: number;
  clicks: number;
  impressions: number;
  ctr: number;          // Click-through rate (%)
  conversions: number;
  date: string;         // ISO string format (YYYY-MM-DD)
}
