"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { createClient } from "@supabase/supabase-js";
import {
  Zap,
  Calculator,
  BookOpen,
  TrendingUp,
  Globe,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
} from "lucide-react";

/* ---------- Supabase connection ---------- */

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

/* ---------- Cache helpers ---------- */

function readCache(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

function writeCache(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    // cache full or blocked, ignore
  }
}

// Check if fresh data is different from cached data
function isDifferent(oldData, newData) {
  if (!oldData || !newData) return true;
  if (oldData.length !== newData.length) return true;
  for (let i = 0; i < oldData.length; i++) {
    if (oldData[i].id !== newData[i].id) return true;
    if (oldData[i].title !== newData[i].title) return true;
    if (oldData[i].image_url !== newData[i].image_url) return true;
  }
  return false;
}

/* ---------- Typewriter text ---------- */

function Typewriter({ text, speed = 20 }) {
  const [shown, setShown] = useState("");

  useEffect(() => {
    setShown("");
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(timer);
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);

  return (
    <span>
      {shown}
      <span className="ml-0.5 inline-block h-[0.9em] w-[3px] animate-pulse bg-brand-green align-middle" />
    </span>
  );
}

/* ---------- Post Slider (auto-slide every 2 seconds, cached) ---------- */

function PostSlider() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    // 1. Show cached posts instantly
    const cached = readCache("inrinvester-slider-posts");
    if (cached && cached.length > 0) {
      setPosts(cached);
      setLoading(false);
    }

    // 2. Check server for new posts in background
    async function checkFresh() {
      const { data, error } = await supabase
        .from("posts")
        .select("id, title, slug, tag, description, image_url")
        .eq("published", true)
        .order("created_at", { ascending: false })
        .limit(5);

      if (!error && data) {
        if (isDifferent(cached, data)) {
          setPosts(data);
          writeCache("inrinvester-slider-posts", data);
        }
      }
      setLoading(false);
    }
    checkFresh();
  }, []);

  useEffect(() => {
    if (posts.length < 2 || paused) return;

    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % posts.length);
    }, 2000);

    return () => clearInterval(timer);
  }, [posts.length, paused]);

  useEffect(() => {
    if (index >= posts.length) setIndex(0);
  }, [posts.length, index]);

  if (loading) {
    return (
      <section className="relative z-10 flex h-[440px] w-full items-center justify-center bg-surface-1 md:h-[540px]">
        <p className="text-muted-foreground">Loading posts...</p>
      </section>
    );
  }

  if (posts.length === 0) {
    return (
      <section className="relative z-10 flex h-[440px] w-full flex-col items-center justify-center gap-3 bg-surface-1 px-4 text-center md:h-[540px]">
        <h1 className="font-heading text-4xl font-extrabold tracking-tight md:text-6xl">
          Invest Smarter. <span className="text-brand-green">Stay Ahead.</span>
        </h1>
        <p className="max-w-xl text-muted-foreground md:text-lg">
          Real-time market insights and free financial tools for the modern
          Indian retail investor.
        </p>
      </section>
    );
  }

  const post = posts[index];

  function prev() {
    setIndex((index - 1 + posts.length) % posts.length);
  }
  function next() {
    setIndex((index + 1) % posts.length);
  }

  return (
    <section
      className="relative z-10 w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div className="relative h-[440px] w-full overflow-hidden bg-surface-1 md:h-[540px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={post.id}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0"
          >
            {post.image_url && (
              <motion.img
                src={post.image_url}
                alt={post.title}
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 2, ease: "linear" }}
                className="h-full w-full object-cover object-center"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-[#0a0f1e]/45 to-[#0a0f1e]/10" />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto w-full max-w-6xl px-4 pb-16 md:pb-20">
            {post.tag && (
              <p className="mb-3 text-xs uppercase tracking-widest text-brand-green">
                {post.tag}
              </p>
            )}

            <h1 className="min-h-[2.2em] max-w-3xl font-heading text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              <Typewriter key={"title-" + post.id} text={post.title} speed={20} />
            </h1>

            {post.description && (
              <p className="mt-3 min-h-[3em] max-w-xl text-muted-foreground md:text-lg">
                <Typewriter
                  key={"desc-" + post.id}
                  text={post.description}
                  speed={8}
                />
              </p>
            )}

            <Link href={"/posts/" + post.slug}>
              <motion.button
                className="mt-6 flex items-center gap-2 rounded-lg bg-brand-green px-6 py-3 font-medium text-white shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:bg-[#059669]"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
              >
                Read More <ArrowRight className="h-4 w-4" />
              </motion.button>
            </Link>
          </div>
        </div>

        {posts.length > 1 && !paused && (
          <motion.div
            key={"progress-" + index}
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2, ease: "linear" }}
            className="absolute bottom-0 left-0 z-10 h-[3px] bg-brand-green shadow-[0_0_10px_rgba(16,185,129,0.8)]"
          />
        )}

        {posts.length > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Previous post"
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/40 p-2.5 text-white backdrop-blur transition-colors hover:border-brand-green hover:text-brand-green md:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              aria-label="Next post"
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/40 p-2.5 text-white backdrop-blur transition-colors hover:border-brand-green hover:text-brand-green md:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
              {posts.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => setIndex(i)}
                  aria-label={"Go to post " + (i + 1)}
                  className={
                    "h-2 rounded-full transition-all duration-300 " +
                    (i === index
                      ? "w-8 bg-brand-green shadow-[0_0_10px_rgba(16,185,129,0.7)]"
                      : "w-2 bg-white/40 hover:bg-white/70")
                  }
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

/* ---------- Latest Posts (cached, 8 first, Show More adds 10) ---------- */

function LatestPosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(false);

  async function fetchPosts(from, count) {
    const { data, error } = await supabase
      .from("posts")
      .select("id, title, slug, tag, description, image_url, created_at")
      .eq("published", true)
      .order("created_at", { ascending: false })
      .range(from, from + count - 1);

    if (error || !data) return [];
    return data;
  }

  useEffect(() => {
    // 1. Show cached posts instantly
    const cached = readCache("inrinvester-latest-posts");
    if (cached && cached.posts && cached.posts.length > 0) {
      setPosts(cached.posts);
      setHasMore(cached.hasMore);
      setLoading(false);
    }

    // 2. Check server for new posts in background
    async function checkFresh() {
      const data = await fetchPosts(0, 9);
      const freshPosts = data.slice(0, 8);
      const freshHasMore = data.length > 8;

      const cachedPosts = cached ? cached.posts : null;
      if (isDifferent(cachedPosts, freshPosts)) {
        setPosts(freshPosts);
        setHasMore(freshHasMore);
        writeCache("inrinvester-latest-posts", {
          posts: freshPosts,
          hasMore: freshHasMore,
        });
      }
      setLoading(false);
    }
    checkFresh();
  }, []);

  async function loadMore() {
    setLoadingMore(true);
    const data = await fetchPosts(posts.length, 11);
    const newPosts = [...posts, ...data.slice(0, 10)];
    const newHasMore = data.length > 10;
    setPosts(newPosts);
    setHasMore(newHasMore);
    writeCache("inrinvester-latest-posts", {
      posts: newPosts,
      hasMore: newHasMore,
    });
    setLoadingMore(false);
  }

  return (
    <section className="relative z-10 mx-auto w-full max-w-6xl px-4 py-12 md:py-16">
      <div className="mb-4 border-b border-border pb-6">
        <p className="mb-2 text-xs uppercase tracking-widest text-brand-green">
          From the blog
        </p>
        <h2 className="font-heading text-4xl font-bold">Latest Posts</h2>
      </div>

      {loading ? (
        <p className="py-12 text-center text-muted-foreground">
          Loading posts...
        </p>
      ) : posts.length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">
          No posts published yet.
        </p>
      ) : (
        <>
          <div>
            {posts.map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 8) * 0.05 }}
              >
                <Link
                  href={"/posts/" + post.slug}
                  className="group relative flex items-center gap-5 border-b border-border px-2 py-6 transition-all duration-300 hover:border-brand-green/60 hover:pl-5"
                >
                  <div className="pointer-events-none absolute left-10 top-1/2 h-16 w-16 -translate-y-1/2 rounded-full bg-brand-green/20 opacity-0 blur-[40px] transition-opacity duration-500 group-hover:opacity-100" />

                  {post.image_url ? (
                    <img
                      src={post.image_url}
                      alt=""
                      className="relative h-20 w-28 shrink-0 rounded-xl object-cover md:h-24 md:w-36"
                    />
                  ) : (
                    <div className="relative flex h-20 w-28 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-xs text-muted-foreground md:h-24 md:w-36">
                      No image
                    </div>
                  )}

                  <div className="relative min-w-0 flex-1">
                    {post.tag && (
                      <p className="text-xs uppercase tracking-wider text-brand-green">
                        {post.tag}
                      </p>
                    )}
                    <h3 className="mt-1 truncate font-heading text-lg font-bold transition-colors group-hover:text-brand-green md:text-2xl">
                      {post.title}
                    </h3>
                    {post.description && (
                      <p className="mt-1 hidden truncate text-muted-foreground sm:block">
                        {post.description}
                      </p>
                    )}
                    <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {new Date(post.created_at).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>

                  <ArrowUpRight className="relative h-5 w-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-green" />
                </Link>
              </motion.div>
            ))}
          </div>

          {hasMore && (
            <div className="mt-10 flex justify-center">
              <motion.button
                onClick={loadMore}
                disabled={loadingMore}
                className="rounded-lg border border-border px-8 py-3 font-medium transition-colors hover:border-brand-green/60 hover:text-brand-green disabled:opacity-60"
                whileHover={{ scale: loadingMore ? 1 : 1.02 }}
                whileTap={{ scale: loadingMore ? 1 : 0.95 }}
              >
                {loadingMore ? "Loading..." : "Show More Posts"}
              </motion.button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

/* ---------- Newsletter subscribe ---------- */

function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubscribe(e) {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    const cleanEmail = email.trim().toLowerCase();
    const { error } = await supabase
      .from("subscribers")
      .insert([{ email: cleanEmail }]);

    if (error) {
      if (error.code === "23505") {
        setStatus("You are already subscribed.");
      } else {
        setStatus("Something went wrong. Please try again.");
      }
    } else {
      setStatus("Subscribed. Welcome to Inrinvester.");
      setEmail("");
    }
    setLoading(false);
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-20">
      <div className="relative flex flex-col items-start gap-8 border-t border-border pt-14 md:flex-row md:items-center">
        <div className="pointer-events-none absolute -top-10 left-0 h-32 w-64 rounded-full bg-brand-green/15 blur-[70px]" />

        <div className="relative md:w-1/2">
          <h2 className="mb-3 font-heading text-3xl font-bold md:text-4xl">
            Get new posts in your inbox
          </h2>
          <p className="text-muted-foreground">
            Subscribe once and every new post reaches your email. No spam,
            only market lessons and updates.
          </p>
        </div>

        <form
          onSubmit={handleSubscribe}
          className="relative flex w-full flex-col gap-3 md:w-1/2"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="flex-1 border-b border-border bg-transparent px-1 py-3 outline-none transition-colors placeholder:text-muted-foreground focus:border-brand-green"
            />
            <motion.button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-brand-green px-6 py-3 font-medium text-white transition-opacity hover:bg-[#059669] disabled:opacity-60"
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.95 }}
            >
              {loading ? "Subscribing..." : "Subscribe"}
            </motion.button>
          </div>
          {status ? (
            <span className="text-sm text-brand-green">{status}</span>
          ) : (
            <span className="text-xs text-muted-foreground">
              No spam. Unsubscribe at any time.
            </span>
          )}
        </form>
      </div>
    </section>
  );
}

/* ---------- Data ---------- */

const FEATURES = [
  {
    title: "Live Market Pulse",
    desc: "Real-time updates, auto-refreshing sparklines, and beautifully minimal market dashboards.",
    icon: Zap,
    iconColor: "text-yellow-400",
  },
  {
    title: "Free Calculators",
    desc: "SIP, EMI, Lumpsum, and Inflation tools designed for absolute clarity and speed.",
    icon: Calculator,
    iconColor: "text-brand-green",
  },
  {
    title: "Knowledge Vault",
    desc: "Short, clear lessons on investing — no jargon, no noise, made for Indian investors.",
    icon: BookOpen,
    iconColor: "text-blue-400",
    link: { label: "Start learning", href: "/knowledge" },
  },
];

const TOOLS_PREVIEW = [
  { title: "SIP Calculator", href: "/tools/sip-calculator", icon: TrendingUp, iconColor: "text-brand-green" },
  { title: "EMI Planner", href: "/tools/emi-calculator", icon: Calculator, iconColor: "text-blue-400" },
  { title: "Lumpsum Growth", href: "/tools/lumpsum", icon: Globe, iconColor: "text-purple-400" },
  { title: "Inflation Impact", href: "/tools/inflation", icon: ShieldCheck, iconColor: "text-red-400" },
];

/* ---------- Home Page ---------- */

export default function Home() {
  return (
    <div className="flex flex-col items-center overflow-x-clip pb-20">
      <PostSlider />

      <LatestPosts />

      {/* Features */}
      <section className="relative z-10 mx-auto w-full max-w-6xl px-4 py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative border-t border-border px-2 py-10 transition-colors duration-300 hover:border-brand-green/60 md:border-l md:border-t-0 md:px-8 md:first:border-l-0 md:first:pl-2"
              >
                <div className="pointer-events-none absolute left-8 top-10 h-24 w-24 rounded-full bg-brand-green/20 opacity-0 blur-[50px] transition-opacity duration-500 group-hover:opacity-100" />

                <Icon
                  className={
                    "relative mb-6 h-8 w-8 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110 " +
                    feature.iconColor
                  }
                />
                <h3 className="relative mb-3 font-heading text-xl font-bold transition-colors group-hover:text-brand-green">
                  {feature.title}
                </h3>
                <p className="relative leading-relaxed text-muted-foreground">
                  {feature.desc}
                </p>
                {feature.link && (
                  <Link
                    href={feature.link.href}
                    className="relative mt-4 flex items-center text-sm text-brand-green hover:underline"
                  >
                    {feature.link.label}
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Tools */}
      <section className="mx-auto w-full max-w-6xl px-4 py-12 md:py-16">
        <div className="mb-4 flex flex-col items-start justify-between gap-4 pb-4 md:flex-row md:items-end md:gap-0">
          <div>
            <h2 className="mb-2 font-heading text-4xl font-bold">
              Precision Tools
            </h2>
            <p className="text-muted-foreground">
              The math behind your financial freedom.
            </p>
          </div>
          <Link
            href="/tools"
            className="hidden items-center text-brand-green hover:underline md:flex"
          >
            View All Tools <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>

        <div>
          {TOOLS_PREVIEW.map((tool, i) => {
            const Icon = tool.icon;
            return (
              <motion.div
                key={tool.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  href={tool.href}
                  className="group relative flex items-center gap-5 border-t border-border px-2 py-6 transition-all duration-300 last:border-b hover:border-brand-green/60 hover:pl-5"
                >
                  <div className="pointer-events-none absolute left-10 top-1/2 h-16 w-16 -translate-y-1/2 rounded-full bg-brand-green/20 opacity-0 blur-[40px] transition-opacity duration-500 group-hover:opacity-100" />

                  <Icon
                    className={
                      "relative h-7 w-7 shrink-0 transition-transform duration-300 group-hover:scale-110 " +
                      tool.iconColor
                    }
                  />
                  <span className="relative flex-1 font-heading text-lg font-bold transition-colors group-hover:text-brand-green md:text-xl">
                    {tool.title}
                  </span>
                  <span className="relative hidden text-xs uppercase tracking-wider text-muted-foreground sm:block">
                    Launch
                  </span>
                  <ArrowUpRight className="relative h-5 w-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-green" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      <Newsletter />
    </div>
  );
}