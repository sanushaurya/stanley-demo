// Mock domain data used throughout the MVP demo.
// All numbers are pre-aggregated so the dashboard feels instant.

export type Author = {
  id: string;
  name: string;
  email: string;
};

export type Book = {
  id: string;
  title: string;
};

export type Campaign = {
  id: string;
  name: string;
  utmSource: string;
  utmCampaign: string;
  utmMedium: string;
};

export type Link = {
  id: string;
  slug: string;
  defaultUrl: string;
  countryOverrides: { country: string; url: string }[];
  campaignId: string;
};

export type Click = {
  clickId: string;
  linkId: string;
  country: string;
  referrer: string;
  timestamp: string;
};

export type Conversion = {
  id: string;
  source: "shopify" | "stripe";
  orderId: string;
  amount: number;
  currency: string;
  clickId?: string;
  linkId?: string;
  matchConfidence: "high" | "medium" | "unmatched";
  timestamp: string;
};

export const author: Author = {
  id: "auth_7a13aa91",
  name: "Sara Klein",
  email: "sara@myauthor.studio"
};

export const book: Book = {
  id: "book_tiny_launch",
  title: "The Tiny Launch Manual"
};

export const campaign: Campaign = {
  id: "camp_may_launch",
  name: "May Launch Push",
  utmSource: "newsletter",
  utmCampaign: "may-launch",
  utmMedium: "email"
};

export const link: Link = {
  id: "link_read_tiny_launch",
  slug: "read-tiny-launch",
  defaultUrl: "https://myauthor.shop/books/tiny-launch",
  countryOverrides: [
    {
      country: "Germany",
      url: "https://myauthor.shop/eu/tiny-launch"
    }
  ],
  campaignId: campaign.id
};

export const clicks: Click[] = [
  {
    clickId: "9f0c9a0e-0fe2-4c88-9f58-5b5de31fb101",
    linkId: link.id,
    country: "United States",
    referrer: "newsletter.sara-letter.com",
    timestamp: "2025-05-21T09:14:12Z"
  },
  {
    clickId: "2a1cc7f9-7941-4b67-b3a1-9e2a0d74c932",
    linkId: link.id,
    country: "United States",
    referrer: "twitter.com",
    timestamp: "2025-05-21T10:02:45Z"
  },
  {
    clickId: "b89f2a20-1d4f-4b1d-a3d3-796c36f5be8a",
    linkId: link.id,
    country: "Germany",
    referrer: "newsletter.sara-letter.com",
    timestamp: "2025-05-22T18:27:03Z"
  },
  {
    clickId: "e32d993c-9cef-4e0f-9d2b-0ee16c84c8a7",
    linkId: link.id,
    country: "United Kingdom",
    referrer: "blog.sara-words.com",
    timestamp: "2025-05-23T07:51:29Z"
  },
  {
    clickId: "53a3cbb2-0b74-4f2a-a88c-7ce56333461c",
    linkId: link.id,
    country: "United States",
    referrer: "twitter.com",
    timestamp: "2025-05-24T12:09:18Z"
  }
];

export const conversions: Conversion[] = [
  {
    id: "conv_shopify_1001",
    source: "shopify",
    orderId: "#1043",
    amount: 2900,
    currency: "USD",
    clickId: "9f0c9a0e-0fe2-4c88-9f58-5b5de31fb101",
    linkId: link.id,
    matchConfidence: "high",
    timestamp: "2025-05-21T09:16:31Z"
  },
  {
    id: "conv_shopify_1002",
    source: "shopify",
    orderId: "#1048",
    amount: 2900,
    currency: "USD",
    linkId: link.id,
    matchConfidence: "medium",
    timestamp: "2025-05-22T18:33:52Z"
  },
  {
    id: "conv_stripe_2012",
    source: "stripe",
    orderId: "cs_test_a1BxC2",
    amount: 4900,
    currency: "USD",
    matchConfidence: "unmatched",
    timestamp: "2025-05-24T12:21:04Z"
  }
];

// Simple aggregates used on dashboard (mocked for demo).

export const clicksLast7 = clicks.length;
export const clicksLast30 = clicks.length;

export const topReferrers = [
  { referrer: "newsletter.sara-letter.com", count: 2 },
  { referrer: "twitter.com", count: 2 },
  { referrer: "blog.sara-words.com", count: 1 }
];

export const topCountries = [
  { country: "United States", count: 3 },
  { country: "Germany", count: 1 },
  { country: "United Kingdom", count: 1 }
];

export const perLink = [
  {
    label: "read-tiny-launch · May Launch Push",
    clicks: clicks.length,
    conversions: conversions.length,
    revenue: (conversions[0].amount + conversions[1].amount + conversions[2].amount) / 100,
    lastConversion: "3 days ago",
    confidence: "medium"
  }
];

export const mockAuthor = author;
export const mockBook = book;
export const mockLink = link;
export const mockCampaign = campaign;


