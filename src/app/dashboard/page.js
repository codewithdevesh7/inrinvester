"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Star,
  ArrowUpRight,
  ArrowDownRight,
  Search,
} from "lucide-react";
import { LineChart, Line, ResponsiveContainer } from "recharts";

/* ---------- Data ---------- */

const ASSETS = [
  { label: "Bitcoin", short: "BTC", symbol: "BTCUSDT", source: "binance" },
  { label: "Ethereum", short: "ETH", symbol: "ETHUSDT", source: "binance" },
  { label: "Solana", short: "SOL", symbol: "SOLUSDT", source: "binance" },
  { label: "XRP", short: "XRP", symbol: "XRPUSDT", source: "binance" },
  { label: "Dogecoin", short: "DOGE", symbol: "DOGEUSDT", source: "binance" },
  { label: "BNB", short: "BNB", symbol: "BNBUSDT", source: "binance" },
  { label: "Cardano", short: "ADA", symbol: "ADAUSDT", source: "binance" },
  { label: "Avalanche", short: "AVAX", symbol: "AVAXUSDT", source: "binance" },
  { label: "Gold", short: "GOLD", symbol: "XAUUSDT", source: "bybit" },
  { label: "Silver", short: "SILVER", symbol: "XAGUSDT", source: "bybit" },
];

/* ---------- Load one asset with its sparkline ---------- */

async function loadAsset(asset) {
  let price, changePercent, spark;

  if (asset.source === "bybit") {
    const [tickerRes, klineRes] = await Promise.all([
      fetch(
        "https://api.bybit.com/v5/market/tickers?category=linear&symbol=" +
          asset.symbol
      ),
      fetch(
        "https://api.bybit.com/v5/market/kline?category=linear&symbol=" +
          asset.symbol +
          "&interval=60&limit=24"
      ),
    ]);
    const ticker = (await tickerRes.json()).result.list[0];
    const rows = (await klineRes.json()).result.list.slice().reverse();
    price = parseFloat(ticker.lastPrice);
    changePercent = parseFloat(ticker.price24hPcnt) * 100;
    spark = rows.map((row) => ({ value: parseFloat(row[4]) }));
  } else {
    const [tickerRes, klineRes] = await Promise.all([
      fetch(
        "https://api.binance.com/api/v3/ticker/24hr?symbol=" + asset.symbol
      ),
      fetch(
        "https://api.binance.com/api/v3/klines?symbol=" +
          asset.symbol +
          "&interval=1h&limit=24"
      ),
    ]);
    const ticker = await tickerRes.json();
    const rows = await klineRes.json();
    price = parseFloat(ticker.lastPrice);
    changePercent = parseFloat(ticker.priceChangePercent);
    spark = rows.map((row) => ({ value: parseFloat(row[4]) }));
  }

  return { ...asset, price, changePercent, spark };
}

/* ---------- One row ---------- */

function MarketRow({ data, usdInr, watched, onStar, index }) {
  const isUp = data.changePercent >= 0;
  const priceInr = data.price * usdInr;

  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="group relative flex items-center gap-4 border-b border-border px-2 py-6 transition-all duration-300 hover:border-brand-green/60 hover:pl-5"
    >
      <div className="pointer-events-none absolute left-16 top-1/2 h-16 w-24 -translate-y-1/2 rounded-full bg-brand-green/20 opacity-0 blur-[45px] transition-opacity duration-500 group-hover:opacity-100" />

      <span className="relative w-6 font-mono text-sm text-muted-foreground">
        {index + 1}
      </span>

      <span className="relative min-w-0 flex-1">
        <span className="block truncate font-heading text-lg font-bold transition-colors group-hover:text-brand-green">
          {data.label}
        </span>
        <span className="block text-xs uppercase tracking-wider text-muted-foreground">
          {data.short}
        </span>
      </span>

      <span className="relative hidden h-12 w-32 opacity-60 transition-opacity group-hover:opacity-100 sm:block md:w-44">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data.spark}>
            <Line
              type="monotone"
              dataKey="value"
              stroke={isUp ? "#10b981" : "#f43f5e"}
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </span>

      <span className="relative text-right">
        <span className="block font-mono text-lg font-bold md:text-xl">
          ₹{" "}
          {priceInr.toLocaleString("en-IN", {
            maximumFractionDigits: priceInr < 100 ? 2 : 0,
          })}
        </span>
        <span className="block font-mono text-xs text-muted-foreground">
          {"$" + data.price.toLocaleString("en-US")}
        </span>
      </span>

      <span
        className={
          "relative flex w-24 items-center justify-end font-mono text-sm font-medium " +
          (isUp ? "text-brand-green" : "text-danger")
        }
      >
        {isUp ? (
          <ArrowUpRight className="mr-0.5 h-4 w-4" />
        ) : (
          <ArrowDownRight className="mr-0.5 h-4 w-4" />
        )}
        {Math.abs(data.changePercent).toFixed(2)}%
      </span>

      <button
        onClick={onStar}
        aria-label="Watchlist"
        className={
          "relative rounded-full p-2 transition-colors " +
          (watched
            ? "text-yellow-400"
            : "text-muted-foreground hover:text-yellow-400")
        }
      >
        <Star className="h-5 w-5" fill={watched ? "currentColor" : "none"} />
      </button>
    </motion.div>
  );
}

/* ---------- Dashboard Page ---------- */

export default function Dashboard() {
  const [list, setList] = useState([]);
  const [usdInr, setUsdInr] = useState(84);
  const [watchlist, setWatchlist] = useState([]);
  const [search, setSearch] = useState("");
  const [watchlistOnly, setWatchlistOnly] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("inrinvester-watchlist");
    if (saved) setWatchlist(JSON.parse(saved));
  }, []);

  function toggleStar(symbol) {
    const next = watchlist.includes(symbol)
      ? watchlist.filter((s) => s !== symbol)
      : [...watchlist, symbol];
    setWatchlist(next);
    localStorage.setItem("inrinvester-watchlist", JSON.stringify(next));
  }

  useEffect(() => {
    let cancelled = false;

    async function loadAll() {
      const results = await Promise.allSettled(ASSETS.map(loadAsset));
      const successful = results
        .filter((r) => r.status === "fulfilled")
        .map((r) => r.value);

      if (!cancelled && successful.length > 0) setList(successful);

      try {
        const rateRes = await fetch(
          "https://api.frankfurter.app/latest?from=USD&to=INR"
        );
        const rate = await rateRes.json();
        if (!cancelled && rate.rates && rate.rates.INR) {
          setUsdInr(rate.rates.INR);
        }
      } catch (e) {
        // keep the previous rate
      }
    }

    loadAll();
    const timer = setInterval(loadAll, 15000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, []);

  const filtered = list.filter((a) => {
    const match =
      a.label.toLowerCase().includes(search.toLowerCase()) ||
      a.short.toLowerCase().includes(search.toLowerCase());
    return match && (!watchlistOnly || watchlist.includes(a.symbol));
  });

  const gainers = list.filter((a) => a.changePercent >= 0).length;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20">
      <section className="relative py-12 md:py-16">
        <div className="pointer-events-none absolute -top-10 left-0 h-40 w-72 rounded-full bg-brand-green/15 blur-[80px]" />
        <p className="relative mb-2 flex items-center gap-2 text-xs uppercase tracking-widest text-brand-green">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-green opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-green" />
          </span>
          Live Dashboard
        </p>
        <h1 className="relative font-heading text-4xl font-extrabold tracking-tight md:text-6xl">
          Market <span className="text-brand-green">Pulse</span>
        </h1>
        <p className="relative mt-3 text-muted-foreground">
          {list.length === 0
            ? "Loading live data..."
            : gainers +
              " up, " +
              (list.length - gainers) +
              " down in the last 24 hours · $1 = ₹" +
              usdInr.toFixed(2)}
        </p>
      </section>

      <section className="mb-2 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center gap-3 border-b border-border pb-3 transition-colors focus-within:border-brand-green">
          <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search assets... BTC, Gold, Silver"
            className="w-full bg-transparent outline-none placeholder:text-muted-foreground"
          />
        </div>

        <button
          onClick={() => setWatchlistOnly(!watchlistOnly)}
          className={
            "flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 font-medium transition-colors " +
            (watchlistOnly
              ? "border-yellow-400/60 bg-yellow-400/10 text-yellow-400"
              : "border-border hover:border-yellow-400/60 hover:text-yellow-400")
          }
        >
          <Star
            className="h-4 w-4"
            fill={watchlistOnly ? "currentColor" : "none"}
          />
          Watchlist ({watchlist.length})
        </button>
      </section>

      {list.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">
          Loading live data...
        </p>
      ) : filtered.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">
          {watchlistOnly
            ? "Your watchlist is empty. Tap the star on any row."
            : "Nothing found. Try another name."}
        </p>
      ) : (
        <section>
          {filtered.map((asset, i) => (
            <MarketRow
              key={asset.symbol}
              data={asset}
              usdInr={usdInr}
              watched={watchlist.includes(asset.symbol)}
              onStar={() => toggleStar(asset.symbol)}
              index={i}
            />
          ))}
        </section>
      )}
    </div>
  );
}