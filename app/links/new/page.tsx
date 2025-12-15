"use client";

import { useState } from "react";
import { Card } from "@/components/Card";
import { Badge } from "@/components/Badge";
import { mockLink, mockCampaign } from "@/lib/mockData";

export default function NewLinkPage() {
  const [slug, setSlug] = useState(mockLink.slug);
  const [defaultUrl, setDefaultUrl] = useState(mockLink.defaultUrl);
  const [countryUrl, setCountryUrl] = useState(
    mockLink.countryOverrides[0]?.url ?? ""
  );
  const [campaignName, setCampaignName] = useState(mockCampaign.name);
  const [generated, setGenerated] = useState(false);

  const shortLink = `https://u.read/${slug}`;

  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-semibold text-slate-900">Create link</h1>
        <p className="mt-1 text-sm text-slate-600">
          Issue a single, book-specific link that can route readers to the right
          store by country while keeping tracking consistent.
        </p>
      </header>

      <Card title="Destination" hint="Where should this link send people?">
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Slug
            </label>
            <div className="mt-1 flex items-center gap-2">
              <span className="text-sm text-slate-500">https://u.read/</span>
              <input
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-slate-500 focus:outline-none"
              />
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Keep this human-readable. It&apos;s what you&apos;ll paste into
              emails and social posts.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Default destination URL
            </label>
            <input
              type="url"
              value={defaultUrl}
              onChange={(e) => setDefaultUrl(e.target.value)}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-slate-500 focus:outline-none"
              placeholder="https://your-store.com/books/tiny-launch"
            />
            <p className="mt-1 text-xs text-slate-500">
              This is where most readers will land if we don&apos;t have a
              country-specific override.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Germany destination (optional)
            </label>
            <input
              type="url"
              value={countryUrl}
              onChange={(e) => setCountryUrl(e.target.value)}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-slate-500 focus:outline-none"
              placeholder="https://your-store.com/eu/tiny-launch"
            />
            <p className="mt-1 text-xs text-slate-500">
              Example of a country override. In production you can add as many
              as you need.
            </p>
          </div>
        </div>
      </Card>

      <Card title="Campaign" hint="Attribute clicks to a launch or channel.">
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Campaign
            </label>
            <select
              value={campaignName}
              onChange={(e) => setCampaignName(e.target.value)}
              className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-slate-500 focus:outline-none"
            >
              <option>{mockCampaign.name}</option>
            </select>
            <p className="mt-1 text-xs text-slate-500">
              For the demo we preloaded a single campaign called &quot;
              {mockCampaign.name}&quot;.
            </p>
          </div>
        </div>
      </Card>

      <Card title="Generate" hint="Links are tracked the moment they go live.">
        <div className="space-y-3">
          <button
            onClick={() => setGenerated(true)}
            className="inline-flex items-center rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Generate link
          </button>

          {generated && (
            <div className="space-y-1 text-sm">
              <div className="flex items-center gap-2">
                <span className="font-medium text-slate-800">
                  Short link ready
                </span>
                <Badge label="high" />
              </div>
              <code className="block rounded-md bg-slate-900 px-3 py-2 text-xs text-slate-100">
                {shortLink}
              </code>
              <p className="text-xs text-slate-500">
                When a reader clicks this, we redirect them to your destination
                and append a lightweight{" "}
                <span className="font-mono">w_click_id</span> so Shopify and
                Stripe checkouts can report back.
              </p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}


