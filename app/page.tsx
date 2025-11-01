'use client';

import { useEffect, useState } from 'react';

type Holding = {
  rowNo: number;
  name: string;
  purchasePrice: number | null;
  quantity: number | null;
  investment: number | null;
  portfolioPct: number | null;
  symbol: string | null;
  cmp: number | null;
  presentValue: number | null;
  gainLoss: number | null;
  gainLossPct: number | null;
  pe: number | null;
  latestEarnings: number | null;
};

type SectorSummary = {
  sector: string;
  totalInvestment: number | null;
  totalPresentValue: number | null;
  sectorGainLoss: number | null;
};

type PortfolioResponse = {
  holdings: Holding[];
  sectorSummaries: SectorSummary[];
};

export default function PortfolioPage() {
  const [data, setData] = useState<PortfolioResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // very simple fetch
    async function fetchPortfolio() {
      try {
        const res = await fetch('/portfolio');
        if (!res.ok) {
          throw new Error('Failed to fetch portfolio');
        }
        const json = (await res.json()) as PortfolioResponse;
        setData(json);
        setError(null);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    }

    fetchPortfolio();
  }, []);

  if (loading) {
    return <p className="p-4">Loading portfolio...</p>;
  }

  if (error) {
    return (
      <p className="p-4 text-red-600">
        Error: {error}
      </p>
    );
  }

  if (!data) {
    return <p className="p-4">No data.</p>;
  }

  const { holdings, sectorSummaries } = data;

  return (
    <main className="p-4 space-y-8">
      {/* Holdings table */}
      <section>
        <h1 className="text-lg font-bold mb-3">Holdings</h1>
        <div className="overflow-x-auto border rounded">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 text-left text-blue-950">Name</th>
                <th className="px-3 py-2 text-left text-blue-950">Qty</th>
                <th className="px-3 py-2 text-left text-blue-950">Buy</th>
                <th className="px-3 py-2 text-left text-blue-950">CMP</th>
                <th className="px-3 py-2 text-left text-blue-950">Value</th>
                <th className="px-3 py-2 text-left text-blue-950">Gain/Loss</th>
              </tr>
            </thead>
            <tbody>
              {holdings.map((h) => (
                <tr key={`${h.rowNo}-${h.name}`} className="border-t">
                  <td className="px-3 py-2">{h.name}</td>
                  <td className="px-3 py-2">{h.quantity ?? '---'}</td>
                  <td className="px-3 py-2">
                    {h.purchasePrice != null
                      ? `${h.purchasePrice.toLocaleString()}`
                      : '---'}
                  </td>
                  <td className="px-3 py-2">
                    {h.cmp != null ? `${h.cmp.toLocaleString()}` : '---'}
                  </td>
                  <td className="px-3 py-2">
                    {h.presentValue != null
                      ? `${h.presentValue.toLocaleString()}`
                      : '---'}
                  </td>
                  <td
                    className="px-3 py-2 font-semibold"
                    style={{
                      color:
                        h.gainLoss != null && h.gainLoss >= 0
                          ? '#15803d'
                          : '#dc2626',
                    }}
                  >
                    {h.gainLoss != null
                      ? `${h.gainLoss.toLocaleString()}`
                      : '---'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Sectors table */}
      <section>
        <h2 className="text-lg font-bold mb-3">Sector Summary</h2>
        <div className="overflow-x-auto border rounded">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 text-left text-blue-950">Sector</th>
                <th className="px-3 py-2 text-left text-blue-950">Investment</th>
                <th className="px-3 py-2 text-left text-blue-950">Present Value</th>
                <th className="px-3 py-2 text-left text-blue-950">Gain/Loss</th>
              </tr>
            </thead>
            <tbody>
              {sectorSummaries.map((s) => (
                <tr key={s.sector} className="border-t">
                  <td className="px-3 py-2">{s.sector}</td>
                  <td className="px-3 py-2">
                    {s.totalInvestment != null
                      ? `${s.totalInvestment.toLocaleString()}`
                      : '---'}
                  </td>
                  <td className="px-3 py-2">
                    {s.totalPresentValue != null
                      ? `${s.totalPresentValue.toLocaleString()}`
                      : '---'}
                  </td>
                  <td
                    className="px-3 py-2 font-semibold"
                    style={{
                      color:
                        s.sectorGainLoss != null && s.sectorGainLoss >= 0
                          ? '#15803d'
                          : '#dc2626',
                    }}
                  >
                    {s.sectorGainLoss != null
                      ? `${s.sectorGainLoss.toLocaleString()}`
                      : '---'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
