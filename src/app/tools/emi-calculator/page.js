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
        <span className="font-mono text-xl font-bold text-blue-400">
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
        className="w-full cursor-pointer accent-[#60a5fa]"
      />
      <div className="mt-2 flex justify-between font-mono text-xs text-muted-foreground">
        <span>{min.toLocaleString("en-IN")}</span>
        <span>{max.toLocaleString("en-IN")}</span>
      </div>
    </div>
  );
}

/* ---------- EMI Calculator Page ---------- */

export default function EmiCalculator() {
  const [loan, setLoan] = useState(1000000);
  const [rate, setRate] = useState(9);
  const [years, setYears] = useState(10);

  const result = useMemo(() => {
    const months = years * 12;
    const monthlyRate = rate / 100 / 12;

    const emi =
      monthlyRate === 0
        ? loan / months
        : (loan * monthlyRate * Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1);

    const totalPayable = emi * months;
    const totalInterest = totalPayable - loan;

    // Remaining balance at the end of each year
    const graph = [{ year: "Start", balance: Math.round(loan) }];
    let balance = loan;
    for (let year = 1; year <= years; year++) {
      for (let m = 0; m < 12; m++) {
        const interestPart = balance * monthlyRate;
        balance = balance - (emi - interestPart);
      }
      graph.push({
        year: "Year " + year,
        balance: Math.max(0, Math.round(balance)),
      });
    }

    return { emi, totalPayable, totalInterest, graph };
  }, [loan, rate, years]);

  const interestPercent =
    result.totalPayable > 0
      ? (result.totalInterest / result.totalPayable) * 100
      : 0;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20">
      <section className="relative py-12 md:py-16">
        <div className="pointer-events-none absolute -top-10 left-0 h-40 w-72 rounded-full bg-blue-500/15 blur-[80px]" />
        <Link
          href="/tools"
          className="relative mb-6 flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-blue-400"
        >
          <ArrowLeft className="h-4 w-4" /> All Tools
        </Link>
        <h1 className="relative font-heading text-4xl font-extrabold tracking-tight md:text-6xl">
          EMI <span className="text-blue-400">Planner</span>
        </h1>
        <p className="relative mt-3 max-w-xl text-muted-foreground">
          Planning a home, car, or personal loan? Move the sliders and see
          your monthly installment before you borrow.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-12 border-t border-border pt-10 lg:grid-cols-2">
        <div>
          <SliderRow
            label="Loan amount"
            value={loan}
            setValue={setLoan}
            min={50000}
            max={10000000}
            step={10000}
            display={rupee(loan)}
          />
          <SliderRow
            label="Interest rate per year"
            value={rate}
            setValue={setRate}
            min={1}
            max={24}
            step={0.1}
            display={rate.toFixed(1) + "%"}
          />
          <SliderRow
            label="Loan period"
            value={years}
            setValue={setYears}
            min={1}
            max={30}
            step={1}
            display={years + " years"}
          />

          <div className="space-y-4 py-8">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Loan amount</span>
              <span className="font-mono text-lg font-medium">
                {rupee(loan)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Total interest</span>
              <span className="font-mono text-lg font-medium text-danger">
                + {rupee(result.totalInterest)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Total payable</span>
              <span className="font-mono text-lg font-medium">
                {rupee(result.totalPayable)}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-border pt-4">
              <span className="font-heading text-lg font-bold">
                Monthly EMI
              </span>
              <span className="font-mono text-2xl font-bold text-blue-400 md:text-3xl">
                {rupee(result.emi)}
              </span>
            </div>

            <div>
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-surface-2">
                <div
                  className="bg-blue-400 transition-all duration-500"
                  style={{ width: 100 - interestPercent + "%" }}
                />
                <div
                  className="bg-danger shadow-[0_0_12px_rgba(244,63,94,0.6)] transition-all duration-500"
                  style={{ width: interestPercent + "%" }}
                />
              </div>
              <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                <span className="text-blue-400">Principal</span>
                <span className="text-danger">
                  Interest {interestPercent.toFixed(0)}%
                </span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="mb-2 font-heading text-2xl font-bold">
            Loan balance over time
          </h2>
          <p className="mb-6 text-sm text-muted-foreground">
            How much of your loan is still left at the end of each year. A
            shorter period means much less interest.
          </p>

          <div className="relative">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-44 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500 opacity-15 blur-[90px]" />
            <ResponsiveContainer width="100%" height={360}>
              <AreaChart
                data={result.graph}
                margin={{ top: 10, right: 0, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="emiColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#60a5fa" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#60a5fa" stopOpacity={0} />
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
                  formatter={(v) => [rupee(v), "Balance left"]}
                />
                <Area
                  type="monotone"
                  dataKey="balance"
                  stroke="#60a5fa"
                  strokeWidth={2.5}
                  fill="url(#emiColor)"
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <p className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
            This is an estimate based on a fixed interest rate. Your bank may
            charge processing fees and the rate can change over time. Please
            check the final terms with your lender.
          </p>
        </div>
      </section>
    </div>
  );
}