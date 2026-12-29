"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

// Marquee mein dikhne wale naam aur unke symbol
const ITEMS = [
  { label: "BTC", symbol: "BTCUSDT", source: "binance" },
  { label: "ETH", symbol: "ETHUSDT", source: "binance" },
  { label: "SOL", symbol: "SOLUSDT", source: "binance" },
  { label: "XRP", symbol: "XRPUSDT", source: "binance" },
  { label: "DOGE", symbol: "DOGEUSDT", source: "binance" },
  { label: "BNB", symbol: "BNBUSDT", source: "binance" },
  { label: "Gold", symbol: "XAUUSDT", source: "bybit" },
  { label: "Silver", symbol: "XAGUSDT", source: "bybit" },
];

function TickerItem({ item }) {
  const upar = item.changePercent >= 0;

  return (
    <span className="flex items-center gap-1.5 font-mono text-sm">
      <span className="font-sans font-medium text-muted-foreground">
        {item.label}
      </span>
      <span className="text-foreground">
        {"$" + item.price.toLocaleString("en-US")}
      </span>
      <span
        className={
          "flex items-center text-xs " +
          (upar ? "text-brand-green" : "text-danger")
        }
      >
        {upar ? (
          <ArrowUpRight className="mr-0.5 h-3 w-3" />
        ) : (
          <ArrowDownRight className="mr-0.5 h-3 w-3" />
        )}
        {Math.abs(item.changePercent).toFixed(2)}%
      </span>
    </span>
  );
}

export function LiveTicker() {
  const [data, setData] = useState([]);

  useEffect(() => {
    let band = false;

    async function dataLao() {
      try {
        const results = await Promise.all(
          ITEMS.map(async (item) => {
            if (item.source === "bybit") {
              // Gold / Silver
              const res = await fetch(
                "https://api.bybit.com/v5/market/tickers?category=linear&symbol=" +
                  item.symbol
              );
              const json = await res.json();
              const t = json.result.list[0];
              return {
                label: item.label,
                price: parseFloat(t.lastPrice),
                changePercent: parseFloat(t.price24hPcnt) * 100,
              };
            }

            // Crypto
            const res = await fetch(
              "https://api.binance.com/api/v3/ticker/24hr?symbol=" +
                item.symbol
            );
            const t = await res.json();
            return {
              label: item.label,
              price: parseFloat(t.lastPrice),
              changePercent: parseFloat(t.priceChangePercent),
            };
          })
        );

        if (!band) setData(results);
      } catch (e) {
        // net band ho to purana data hi dikhta rahega
      }
    }

    dataLao();
    const timer = setInterval(dataLao, 10000);
    return () => {
      band = true;
      clearInterval(timer);
    };
  }, []);

  if (data.length === 0) {
    return (
      <div className="sticky top-16 z-40 block h-[37px] w-full overflow-hidden whitespace-nowrap border-b border-border bg-surface-1 py-2" />
    );
  }

  return (
    <div className="sticky top-16 z-40 flex w-full overflow-hidden whitespace-nowrap border-b border-border bg-surface-1 py-2">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((half) => (
          <div key={half} className="flex w-max gap-8 px-4">
            {[0, 1, 2, 3].map((copy) => (
              <div key={half + "-" + copy} className="flex gap-8">
                {data.map((item) => (
                  <TickerItem
                    key={half + "-" + copy + "-" + item.label}
                    item={item}
                  />
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}