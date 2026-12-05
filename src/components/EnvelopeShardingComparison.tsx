import { useState } from "react";

const customers = [
  { name: "Customer A", count: 800000, colour: "#475569" },
  { name: "Customer B", count: 100000, colour: "#0f766e" },
  { name: "Customer C", count: 75000, colour: "#2563eb" },
  { name: "Customer D", count: 25000, colour: "#b45309" },
];

const format = (count: number) => count.toLocaleString("en-GB");

export default function EnvelopeShardingComparison() {
  const [mode, setMode] = useState<"account" | "envelope">("envelope");
  const byAccount = mode === "account";

  return (
    <figure className="not-prose my-8 rounded-2xl border border-border p-4 sm:p-6">
      <h3 className="text-lg font-semibold">Sharding one million envelopes</h3>
      <fieldset className="mt-4 flex flex-wrap gap-2">
        <legend className="sr-only">Distribution key</legend>
        {(["account", "envelope"] as const).map(value => (
          <button
            key={value}
            type="button"
            aria-pressed={mode === value}
            className={`rounded-lg border px-3 py-2 text-sm font-medium ${mode === value ? "border-accent bg-accent/10" : "border-border"}`}
            onClick={() => setMode(value)}
          >
            By {value}
          </button>
        ))}
      </fieldset>
      <div className="mt-4 flex flex-wrap gap-3 text-xs">
        {customers.map(customer => (
          <div key={customer.name} className="flex items-center gap-1">
            <span
              className="inline-block size-3 rounded-sm"
              style={{ backgroundColor: customer.colour }}
              aria-hidden="true"
            />
            {customer.name}: {format(customer.count)}
          </div>
        ))}
      </div>
      <div className="mt-5 space-y-4" aria-live="polite">
        {customers.map((customer, shard) => {
          const total = byAccount ? customer.count : 250000;
          return (
            <div key={customer.name}>
              <div className="mb-1 flex justify-between text-sm">
                <span>Shard {shard + 1}</span>
                <span className="tabular-nums">{format(total)}</span>
              </div>
              <div
                className="flex h-7 overflow-hidden rounded-md border border-border bg-muted/40"
                aria-label={`Shard ${shard + 1}: ${format(total)} envelopes`}
                role="img"
              >
                {customers.map((source, index) => {
                  const count = byAccount
                    ? index === shard
                      ? source.count
                      : 0
                    : source.count / 4;
                  return (
                    <span
                      key={source.name}
                      style={{
                        width: `${count / 10000}%`,
                        backgroundColor: source.colour,
                      }}
                      title={`${source.name}: ${format(count)}`}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
        <div className="grid grid-cols-2 gap-3 border-t border-border pt-4">
          <div>
            <p className="text-xs">Largest shard workload</p>
            <p className="text-2xl font-semibold">
              {byAccount ? "80%" : "25%"}
            </p>
          </div>
          <div>
            <p className="text-xs">Largest-to-smallest ratio</p>
            <p className="text-2xl font-semibold">
              {byAccount ? "32:1" : "1:1"}
            </p>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-xs leading-relaxed">
        Illustrative distribution, assuming equal work per envelope and balanced
        allocation. Every bar uses the same one-million-envelope scale. Select
        a distribution key to compare.
      </figcaption>
    </figure>
  );
}
