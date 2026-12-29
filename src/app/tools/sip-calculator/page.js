"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

/* ---------- Rupee formatting ---------- */

function rupee(n) {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}

function shortRupee(n) {
  if (n >= 10000000) return "₹" + (n / 10000000).toFixed(1) + " Cr";
  if (n >= 100000) return "₹" + (n / 100000).toFixed(1) + " L";
  if (n >= 1000) return "₹" + (n / 1000).toFixed(0) + "k";
  return "₹" + Math.round(n);
}

/* ---------- One slider row ---------- */

function SliderRow({ label, value, setValue, min, max, step, display }) {
  return (
    <div className="border-b border-border py-6">
      <div className="mb-4 flex items-center justify-between gap-4">
        <label className="font-medium text-muted-foreground">{label}</label>
        <span className="font-mono text-xl font-bold text-brand-green">
          {display}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        className="w-full cursor-pointer accent-[#10b981]"
      />
      <div className="mt-2 flex justify-between font-mono text-xs text-muted-foreground">
        <span>{min.toLocaleString("en-IN")}</span>
        <span>{max.toLocaleString("en-IN")}</span>
      </div>
    </div>
  );
}

/* ---------- SIP Calculator Page ---------- */

export default function SipCalculator() {
  const [monthly, setMonthly] = useState(5000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);

  const result = useMemo(() => {
    const months = years * 12;
    const monthlyRate = rate / 100 / 12;

    const invested = monthly * months;
    const total =
      monthlyRate === 0
        ? invested
        : monthly *
          ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
          (1 + monthlyRate);
    const gains = total - invested;

    const graph = [];
    for (let year = 1; year <= years; year++) {
      const m = year * 12;
      const paid = monthly * m;
      const value =
        monthlyRate === 0
          ? paid
          : monthly *
            ((Math.pow(1 + monthlyRate, m) - 1) / monthlyRate) *
            (1 + monthlyRate);
      graph.push({
        year: "Year " + year,
        invested: Math.round(paid),
        value: Math.round(value),
      });
    }

    return { invested, total, gains, graph };
  }, [monthly, rate, years]);

  const gainsPercent =
    result.total > 0 ? (result.gains / result.total) * 100 : 0;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20">
      <section className="relative py-12 md:py-16">
        <div className="pointer-events-none absolute -top-10 left-0 h-40 w-72 rounded-full bg-brand-green/15 blur-[80px]" />
        <Link
          href="/tools"
          className="relative mb-6 flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-brand-green"
        >
          <ArrowLeft className="h-4 w-4" /> All Tools
        </Link>
        <h1 className="relative font-heading text-4xl font-extrabold tracking-tight md:text-6xl">
          SIP <span className="text-brand-green">Calculator</span>
        </h1>
        <p className="relative mt-3 max-w-xl text-muted-foreground">
          Invest a little every month. Move the sliders and watch how your
          money grows with time.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-12 border-t border-border pt-10 lg:grid-cols-2">
        <div>
          <SliderRow
            label="Monthly investment"
            value={monthly}
            setValue={setMonthly}
            min={500}
            max={100000}
            step={500}
            display={rupee(monthly)}
          />
          <SliderRow
            label="Expected return per year"
            value={rate}
            setValue={setRate}
            min={1}
            max={30}
            step={0.5}
            display={rate + "%"}
          />
          <SliderRow
            label="Time period"
            value={years}
            setValue={setYears}
            min={1}
            max={40}
            step={1}
            display={years + " years"}
          />

          <div className="space-y-4 py-8">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Total invested</span>
              <span className="font-mono text-lg font-medium">
                {rupee(result.invested)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Estimated gains</span>
              <span className="font-mono text-lg font-medium text-brand-green">
                + {rupee(result.gains)}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-border pt-4">
              <span className="font-heading text-lg font-bold">
                Total value
              </span>
              <span className="font-mono text-2xl font-bold text-brand-green md:text-3xl">
                {rupee(result.total)}
              </span>
            </div>

            <div>
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-surface-2">
                <div
                  className="bg-muted-foreground/60 transition-all duration-500"
                  style={{ width: 100 - gainsPercent + "%" }}
                />
                <div
                  className="bg-brand-green shadow-[0_0_12px_rgba(16,185,129,0.6)] transition-all duration-500"
                  style={{ width: gainsPercent + "%" }}
                />
              </div>
              <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                <span>Invested</span>
                <span className="text-brand-green">
                  Gains {gainsPercent.toFixed(0)}%
                </span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="mb-2 font-heading text-2xl font-bold">
            Year-by-year growth
          </h2>
          <p className="mb-6 text-sm text-muted-foreground">
            The dashed line is what you invested, the green line is the total
            value. The gap between them is your gain.
          </p>

          <div className="relative">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-44 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-green opacity-15 blur-[90px]" />
            <ResponsiveContainer width="100%" height={360}>
              <AreaChart
                data={result.graph}
                margin={{ top: 10, right: 0, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="sipColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  stroke="rgba(255,255,255,0.06)"
                  vertical={false}
                />
                <XAxis
                  dataKey="year"
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  minTickGap={40}
                />
                <YAxis
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  width={64}
                  tickFormatter={shortRupee}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "10px",
                    color: "#f1f5f9",
                  }}
                  formatter={(v, name) => [
                    rupee(v),
                    name === "value" ? "Total value" : "Invested",
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  fill="url(#sipColor)"
                  dot={false}
                />
                <Area
                  type="monotone"
                  dataKey="invested"
                  stroke="#94a3b8"
                  strokeWidth={1.5}
                  strokeDasharray="5 5"
                  fill="transparent"
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <p className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
            This is only an estimate. Actual returns depend on the market and
            are never guaranteed. Please do your own research before investing
            in mutual funds.
          </p>
        </div>
      </section>
    </div>
  );
}