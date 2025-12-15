import { Card } from "@/components/Card";
import { Badge } from "@/components/Badge";

export default function IntegrationsPage() {
  const shopifyConnected = true;
  const stripeConnected = true;

  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-semibold text-slate-900">
          Integrations
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Connect the tools that actually collect the money. We listen for
          lightweight webhooks and try to line them up with tracked clicks.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <Card
          title="Shopify"
          hint="Attach orders and checkouts back to a click."
        >
          <div className="flex items-start justify-between">
            <div className="space-y-1 text-sm">
              <p className="font-medium text-slate-800">
                {shopifyConnected ? "Connected" : "Not connected"}
              </p>
              <p className="text-xs text-slate-500">
                We read order webhooks and look for{" "}
                <span className="font-mono">w_click_id</span> or matching UTM
                tags on the session.
              </p>
            </div>
            <Badge label={shopifyConnected ? "connected" : "disconnected"} />
          </div>
        </Card>

        <Card
          title="Stripe"
          hint="Attribute direct Stripe checkouts where possible."
        >
          <div className="flex items-start justify-between">
            <div className="space-y-1 text-sm">
              <p className="font-medium text-slate-800">
                {stripeConnected ? "Connected" : "Not connected"}
              </p>
              <p className="text-xs text-slate-500">
                When a Checkout Session completes, we try to match back using
                the same{" "}
                <span className="font-mono">w_click_id</span> stored in
                metadata, or by timing and country.
              </p>
            </div>
            <Badge label={stripeConnected ? "connected" : "disconnected"} />
          </div>
        </Card>
      </div>

      <Card
        title="How confidence works"
        hint="High, medium, and unmatched signals in the dashboard."
      >
        <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
          <li>
            <span className="font-medium">High</span> – checkout includes a{" "}
            <span className="font-mono">w_click_id</span> that matches a recent
            click on the same device.
          </li>
          <li>
            <span className="font-medium">Medium</span> – no explicit click ID,
            but timing, country, and UTM tags line up with a tracked link.
          </li>
          <li>
            <span className="font-medium">Unmatched</span> – we saw revenue,
            but couldn&apos;t confidently attach it to any click. It still
            appears in totals but without attribution.
          </li>
        </ul>
      </Card>
    </div>
  );
}


