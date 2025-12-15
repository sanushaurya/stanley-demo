"use client";

import { useState } from "react";
import { Card } from "@/components/Card";
import { mockCampaign } from "@/lib/mockData";

export default function NewCampaignPage() {
  const [name, setName] = useState(mockCampaign.name);
  const [utmSource, setUtmSource] = useState(mockCampaign.utmSource);
  const [utmCampaign, setUtmCampaign] = useState(mockCampaign.utmCampaign);
  const [utmMedium, setUtmMedium] = useState(mockCampaign.utmMedium);
  const [saved, setSaved] = useState(false);

  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-semibold text-slate-900">
          Create campaign
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Wrap your links in UTM tags so you can compare launches and channels
          without touching your existing storefront.
        </p>
      </header>

      <Card title="Campaign details">
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Campaign name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-slate-500 focus:outline-none"
            />
            <p className="mt-1 text-xs text-slate-500">
              Something you&apos;d recognize in two months, like &quot;May
              launch push&quot;.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <div>
              <label className="block text-sm font-medium text-slate-700">
                UTM source
              </label>
              <input
                value={utmSource}
                onChange={(e) => setUtmSource(e.target.value)}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-slate-500 focus:outline-none"
                placeholder="newsletter"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">
                UTM campaign
              </label>
              <input
                value={utmCampaign}
                onChange={(e) => setUtmCampaign(e.target.value)}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-slate-500 focus:outline-none"
                placeholder="may-launch"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">
                UTM medium
              </label>
              <input
                value={utmMedium}
                onChange={(e) => setUtmMedium(e.target.value)}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-slate-500 focus:outline-none"
                placeholder="email"
              />
            </div>
          </div>

          <button
            onClick={() => setSaved(true)}
            className="inline-flex items-center rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Save campaign
          </button>

          {saved && (
            <p className="text-xs text-emerald-700">
              Campaign saved (mock). Any links attached to this campaign will
              inherit these UTM tags when shared.
            </p>
          )}
        </div>
      </Card>
    </div>
  );
}


