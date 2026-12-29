"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { createClient } from "@supabase/supabase-js";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Link2,
  Share2,
  Tag,
} from "lucide-react";

/* ---------- Supabase connection ---------- */

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

/* ---------- Post reading page ---------- */

export default function PostPage({ params }) {
  const { slug } = use(params);
  const [post, setPost] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function loadPost() {
      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .eq("slug", slug)
        .eq("published", true)
        .single();

      if (!error && data) {
        setPost(data);

        // Other recent posts
        const { data: others } = await supabase
          .from("posts")
          .select("id, title, slug, tag, image_url, created_at")
          .eq("published", true)
          .neq("id", data.id)
          .order("created_at", { ascending: false })
          .limit(3);

        if (others) setRelated(others);
      }
      setLoading(false);
    }
    loadPost();
  }, [slug]);

  /* ---------- Share handlers ---------- */

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const input = document.createElement("input");
      input.value = window.location.href;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share && post) {
      try {
        await navigator.share({
          title: post.title,
          text: post.description || post.title,
          url: window.location.href,
        });
        return;
      } catch {
        // User cancelled share dialog
        return;
      }
    }
    handleCopyLink();
  };

  const handleSocialShare = (platform) => {
    if (!post) return;
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(post.title);

    const shareUrls = {
      whatsapp: `https://wa.me/?text=${text}%20${url}`,
      twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    };

    window.open(shareUrls[platform], "_blank", "noopener,noreferrer");
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-muted-foreground">Loading post...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <h1 className="font-heading text-4xl font-extrabold">
          Post not found
        </h1>
        <p className="text-muted-foreground">
          This post may have been removed or is not published yet.
        </p>
        <Link
          href="/"
          className="mt-2 flex items-center gap-2 rounded-lg bg-brand-green px-6 py-3 font-medium text-white hover:bg-[#059669]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
      </div>
    );
  }

  const paragraphs = (post.content || "")
    .split(/\n\s*\n/)
    .filter((p) => p.trim().length > 0);

  return (
    <article className="pb-20">
      {/* Header image */}
      {post.image_url && (
        <div className="relative h-[320px] w-full overflow-hidden md:h-[460px]">
          <motion.img
            src={post.image_url}
            alt={post.title}
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9 }}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-[#0a0f1e]/30 to-transparent" />
        </div>
      )}

      <div className="relative mx-auto w-full max-w-3xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={post.image_url ? "-mt-24" : "pt-12"}
        >
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-brand-green"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>

          {post.tag && (
            <p className="mb-3 flex items-center gap-2 text-xs uppercase tracking-widest text-brand-green">
              <Tag className="h-3.5 w-3.5" />
              {post.tag}
            </p>
          )}

          <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            {post.title}
          </h1>

          {post.description && (
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {post.description}
            </p>
          )}

          {/* Meta + Quick Share */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-6 text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              {new Date(post.created_at).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
              <span className="text-border">|</span>
              <span>By Inrinvester Team</span>
            </p>

            <button
              type="button"
              onClick={handleNativeShare}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-brand-green hover:text-brand-green"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-brand-green" />
                  Copied!
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" />
                  Share
                </>
              )}
            </button>
          </div>

          {/* Content */}
          <div className="mt-8 space-y-6">
            {paragraphs.length > 0 ? (
              paragraphs.map((para, i) => (
                <p
                  key={i}
                  className="whitespace-pre-line text-[17px] leading-[1.85] text-foreground/90"
                >
                  {para}
                </p>
              ))
            ) : (
              <p className="text-muted-foreground">
                No content written for this post yet.
              </p>
            )}
          </div>

          {/* Share Bar */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-y border-border py-5">
            <span className="flex items-center gap-2 text-sm font-medium text-foreground">
              <Share2 className="h-4 w-4 text-brand-green" />
              Share this post
            </span>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleSocialShare("whatsapp")}
                className="rounded-lg border border-border px-3.5 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-brand-green hover:text-brand-green"
              >
                WhatsApp
              </button>
              <button
                type="button"
                onClick={() => handleSocialShare("twitter")}
                className="rounded-lg border border-border px-3.5 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-brand-green hover:text-brand-green"
              >
                X / Twitter
              </button>
              <button
                type="button"
                onClick={() => handleSocialShare("linkedin")}
                className="rounded-lg border border-border px-3.5 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-brand-green hover:text-brand-green"
              >
                LinkedIn
              </button>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-green/10 px-3.5 py-2 text-xs font-medium text-brand-green transition-colors hover:bg-brand-green hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Link Copied
                  </>
                ) : (
                  <>
                    <Link2 className="h-3.5 w-3.5" />
                    Copy Link
                  </>
                )}
              </button>
            </div>
          </div>

          <p className="mt-8 border-l-2 border-brand-green pl-4 text-sm leading-relaxed text-muted-foreground">
            This post is for education only, not financial advice. Always do
            your own research before investing.
          </p>
        </motion.div>

        {/* More posts */}
        {related.length > 0 && (
          <section className="mt-16 border-t border-border pt-10">
            <h2 className="mb-2 font-heading text-2xl font-bold">
              More to read
            </h2>
            <div>
              {related.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link
                    href={"/posts/" + item.slug}
                    className="group flex items-center gap-4 border-t border-border px-2 py-5 transition-all duration-300 last:border-b hover:border-brand-green/60 hover:pl-5"
                  >
                    {item.image_url ? (
                      <img
                        src={item.image_url}
                        alt=""
                        className="h-16 w-24 shrink-0 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-xs text-muted-foreground">
                        No image
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      {item.tag && (
                        <p className="text-xs uppercase tracking-wider text-brand-green">
                          {item.tag}
                        </p>
                      )}
                      <p className="mt-1 truncate font-heading text-lg font-bold transition-colors group-hover:text-brand-green">
                        {item.title}
                      </p>
                    </div>
                    <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-brand-green" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
