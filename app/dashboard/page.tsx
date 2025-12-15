import { Card } from "@/components/Card";
import { Table } from "@/components/Table";
import { Badge } from "@/components/Badge";
import {
  clicksLast7,
  clicksLast30,
  topReferrers,
  topCountries,
  perLink
} from "@/lib/mockData";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold text-slate-900">
          Performance dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Text-first view of how your universal links are performing. All
          attribution is best-effort across Shopify and Stripe.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        <Card title="Clicks (last 7 days)">
          <p className="text-2xl font-semibold text-slate-900">
            {clicksLast7}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Tracked by our redirect layer before sending visitors to your store.
          </p>
        </Card>
        <Card title="Clicks (last 30 days)">
          <p className="text-2xl font-semibold text-slate-900">
            {clicksLast30}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Includes newsletter, social, and blog traffic.
          </p>
        </Card>
        <Card title="Active links">
          <p className="text-2xl font-semibold text-slate-900">1</p>
          <p className="mt-1 text-xs text-slate-600">
            One live universal link mapped to multiple destinations.
          </p>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Card title="Top referrers" hint="Last 30 days">
          <ul className="space-y-1 text-sm text-slate-800">
            {topReferrers.map((r) => (
              <li key={r.referrer} className="flex justify-between">
                <span>{r.referrer}</span>
                <span>{r.count}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Top countries" hint="Last 30 days">
          <ul className="space-y-1 text-sm text-slate-800">
            {topCountries.map((c) => (
              <li key={c.country} className="flex justify-between">
                <span>{c.country}</span>
                <span>{c.count}</span>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <section>
        <Card
          title="Per link / campaign"
          hint="Clicks, conversions, revenue, and match confidence"
        >
          <Table
            headers={[
              "Link",
              "Clicks",
              "Conversions",
              "Revenue",
              "Last conversion",
              "Confidence"
            ]}
            rows={perLink.map((row) => [
              row.label,
              row.clicks.toString(),
              row.conversions.toString(),
              `$${row.revenue.toFixed(2)}`,
              row.lastConversion,
              <Badge key={row.label} label={row.confidence} />
            ])}
          />
          <p className="mt-2 text-xs text-slate-600">
            Confidence summarizes how strong the click → checkout match was,
            based on click IDs, timing, and device signals.
          </p>
        </Card>
      </section>
    </div>
  );
}


