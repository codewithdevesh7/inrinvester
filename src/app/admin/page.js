"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { createClient } from "@supabase/supabase-js";
import {
  Lock,
  Mail,
  LogOut,
  ShieldCheck,
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  X,
  ImagePlus,
} from "lucide-react";

/* ---------- Supabase connection ---------- */

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

const EMPTY_FORM = {
  title: "",
  slug: "",
  tag: "",
  description: "",
  image_url: "",
  content: "",
  published: true,
};

function makeSlug(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}

/* ---------- Admin Page ---------- */

export default function Admin() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [posts, setPosts] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const fileRef = useRef(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session ? data.session.user : null);
      setChecking(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session ? session.user : null);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      loadPosts();
      loadSubscribers();
    }
  }, [user]);

  async function loadPosts() {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) setPosts(data);
  }

  async function loadSubscribers() {
    const { data, error } = await supabase
      .from("subscribers")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) setSubscribers(data);
  }

  async function deleteSubscriber(sub) {
    const sure = window.confirm("Remove this subscriber?\n\n" + sub.email);
    if (!sure) return;

    const { error } = await supabase
      .from("subscribers")
      .delete()
      .eq("id", sub.id);

    if (!error) {
      setMessage("Subscriber removed.");
      loadSubscribers();
    }
  }

  /* ---------- Email all subscribers about a new post ---------- */

  async function notifySubscribers(postData) {
    try {
      const { data } = await supabase.auth.getSession();
      const token = data.session ? data.session.access_token : "";

      const res = await fetch("/api/notify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify(postData),
      });

      const result = await res.json();
      if (result.sent !== undefined) {
        setMessage(
          "Post published. Email sent to " + result.sent + " subscriber(s)."
        );
      } else if (result.error) {
        setMessage("Post published, but email failed: " + result.error);
      }
    } catch (e) {
      setMessage("Post published, but email could not be sent.");
    }
  }

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) setError("Wrong email or password. Please try again.");
    setLoading(false);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setUser(null);
  }

  /* ---------- Image upload ---------- */

  async function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setMessage("");

    const ext = file.name.split(".").pop();
    const fileName =
      Date.now() + "-" + Math.random().toString(36).slice(2) + "." + ext;

    const { error } = await supabase.storage
      .from("post-images")
      .upload(fileName, file);

    if (error) {
      setMessage("Image upload failed: " + error.message);
    } else {
      const { data } = supabase.storage
        .from("post-images")
        .getPublicUrl(fileName);
      setForm((f) => ({ ...f, image_url: data.publicUrl }));
      setMessage("Image uploaded.");
    }

    setUploading(false);
    e.target.value = "";
  }

  function startNew() {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setShowForm(true);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startEdit(post) {
    setForm({
      title: post.title || "",
      slug: post.slug || "",
      tag: post.tag || "",
      description: post.description || "",
      image_url: post.image_url || "",
      content: post.content || "",
      published: post.published,
    });
    setEditingId(post.id);
    setShowForm(true);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    const data = {
      ...form,
      slug: form.slug || makeSlug(form.title),
    };

    const isNewPost = !editingId;

    let result;
    if (editingId) {
      result = await supabase.from("posts").update(data).eq("id", editingId);
    } else {
      result = await supabase.from("posts").insert([data]);
    }

    if (result.error) {
      setMessage("Error: " + result.error.message);
    } else {
      setMessage(editingId ? "Post updated." : "Post published.");
      setForm(EMPTY_FORM);
      setEditingId(null);
      setShowForm(false);
      loadPosts();

      // New published post: email all subscribers
      if (isNewPost && data.published) {
        notifySubscribers(data);
      }
    }
    setSaving(false);
  }

  async function handleDelete(post) {
    const sure = window.confirm(
      "Delete this post? This cannot be undone.\n\n" + post.title
    );
    if (!sure) return;

    const { error } = await supabase.from("posts").delete().eq("id", post.id);
    if (!error) {
      setMessage("Post deleted.");
      loadPosts();
    }
  }

  async function togglePublished(post) {
    const { error } = await supabase
      .from("posts")
      .update({ published: !post.published })
      .eq("id", post.id);
    if (!error) loadPosts();
  }

  /* ---------- Loading ---------- */

  if (checking) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-muted-foreground">Checking session...</p>
      </div>
    );
  }

  /* ---------- Login form ---------- */

  if (!user) {
    return (
      <div className="relative flex flex-col items-center overflow-x-clip px-4 py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-40">
          <div className="absolute left-1/2 top-10 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-green/20 blur-[110px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative w-full max-w-md"
        >
          <p className="mb-2 flex items-center gap-2 text-xs uppercase tracking-widest text-brand-green">
            <Lock className="h-4 w-4" />
            Restricted Area
          </p>
          <h1 className="font-heading text-4xl font-extrabold tracking-tight md:text-5xl">
            Admin <span className="text-brand-green">Login</span>
          </h1>
          <p className="mt-3 text-muted-foreground">
            Only the site owner can sign in here.
          </p>

          <form onSubmit={handleLogin} className="mt-10 space-y-8">
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Mail className="h-4 w-4" /> Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full border-b border-border bg-transparent px-1 py-3 outline-none transition-colors placeholder:text-muted-foreground focus:border-brand-green"
              />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Lock className="h-4 w-4" /> Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
                className="w-full border-b border-border bg-transparent px-1 py-3 outline-none transition-colors placeholder:text-muted-foreground focus:border-brand-green"
              />
            </div>

            {error && (
              <p className="border-l-2 border-danger pl-3 text-sm text-danger">
                {error}
              </p>
            )}

            <motion.button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-brand-green px-6 py-3 font-medium text-white shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-opacity hover:bg-[#059669] disabled:opacity-60"
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.95 }}
            >
              {loading ? "Signing in..." : "Sign In"}
            </motion.button>
          </form>
        </motion.div>
      </div>
    );
  }

  /* ---------- Admin panel ---------- */

  return (
    <div className="relative mx-auto w-full max-w-6xl px-4 pb-20">
      <div className="pointer-events-none absolute -top-10 left-0 h-40 w-72 rounded-full bg-brand-green/15 blur-[80px]" />

      <section className="relative flex flex-wrap items-end justify-between gap-4 py-12 md:py-16">
        <div>
          <p className="mb-2 flex items-center gap-2 text-xs uppercase tracking-widest text-brand-green">
            <ShieldCheck className="h-4 w-4" />
            Admin Panel
          </p>
          <h1 className="font-heading text-4xl font-extrabold tracking-tight md:text-6xl">
            Your <span className="text-brand-green">Posts</span>
          </h1>
          <p className="mt-3 text-muted-foreground">
            {posts.length} post{posts.length === 1 ? "" : "s"} ·{" "}
            {subscribers.length} subscriber
            {subscribers.length === 1 ? "" : "s"} · Logged in as{" "}
            <span className="font-mono text-foreground">{user.email}</span>
          </p>
        </div>

        <div className="flex gap-3">
          <motion.button
            onClick={startNew}
            className="flex items-center gap-2 rounded-lg bg-brand-green px-5 py-3 font-medium text-white shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:bg-[#059669]"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
          >
            <Plus className="h-4 w-4" /> New Post
          </motion.button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg border border-border px-5 py-3 font-medium transition-colors hover:border-danger/60 hover:text-danger"
          >
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </section>

      {message && (
        <p className="mb-6 border-l-2 border-brand-green pl-3 text-sm text-brand-green">
          {message}
        </p>
      )}

      {/* Write / edit form */}
      {showForm && (
        <section className="mb-12 border-t border-border pt-10">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-heading text-2xl font-bold">
              {editingId ? "Edit Post" : "Write a New Post"}
            </h2>
            <button
              onClick={() => setShowForm(false)}
              className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:border-danger/60 hover:text-danger"
              aria-label="Close form"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-8">
            <div>
              <label className="mb-2 block text-sm font-medium text-muted-foreground">
                Title
              </label>
              <input
                required
                value={form.title}
                onChange={(e) =>
                  setForm({
                    ...form,
                    title: e.target.value,
                    slug: editingId ? form.slug : makeSlug(e.target.value),
                  })
                }
                placeholder="SIP vs Lumpsum: Which One Wins?"
                className="w-full border-b border-border bg-transparent px-1 py-3 font-heading text-xl font-bold outline-none transition-colors placeholder:text-muted-foreground focus:border-brand-green"
              />
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-muted-foreground">
                  Slug (URL)
                </label>
                <input
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  placeholder="sip-vs-lumpsum"
                  className="w-full border-b border-border bg-transparent px-1 py-3 font-mono text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-brand-green"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-muted-foreground">
                  Tag / Category
                </label>
                <input
                  value={form.tag}
                  onChange={(e) => setForm({ ...form, tag: e.target.value })}
                  placeholder="Investing Basics"
                  className="w-full border-b border-border bg-transparent px-1 py-3 outline-none transition-colors placeholder:text-muted-foreground focus:border-brand-green"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-muted-foreground">
                Short description (shows in slider)
              </label>
              <textarea
                rows={2}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="One or two lines about this post..."
                className="w-full resize-none border-b border-border bg-transparent px-1 py-3 outline-none transition-colors placeholder:text-muted-foreground focus:border-brand-green"
              />
            </div>

            {/* Image upload */}
            <div>
              <label className="mb-2 block text-sm font-medium text-muted-foreground">
                Post image
              </label>

              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />

              {form.image_url ? (
                <div className="relative">
                  <img
                    src={form.image_url}
                    alt="Post preview"
                    className="h-56 w-full rounded-xl object-cover"
                  />
                  <div className="absolute bottom-3 right-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => fileRef.current.click()}
                      disabled={uploading}
                      className="rounded-lg bg-black/70 px-4 py-2 text-sm font-medium text-white backdrop-blur transition-colors hover:text-brand-green disabled:opacity-60"
                    >
                      {uploading ? "Uploading..." : "Change image"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, image_url: "" })}
                      className="rounded-lg bg-black/70 px-4 py-2 text-sm font-medium text-white backdrop-blur transition-colors hover:text-danger"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileRef.current.click()}
                  disabled={uploading}
                  className="group flex h-44 w-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border transition-colors hover:border-brand-green/60 disabled:opacity-60"
                >
                  <ImagePlus className="h-10 w-10 text-muted-foreground transition-colors group-hover:text-brand-green" />
                  <span className="font-medium">
                    {uploading ? "Uploading image..." : "Tap to upload image"}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    JPG, PNG or WebP from your phone
                  </span>
                </button>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-muted-foreground">
                Post content
              </label>
              <textarea
                rows={12}
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                placeholder="Write your full post here. Leave a blank line between paragraphs."
                className="w-full resize-y border-b border-border bg-transparent px-1 py-3 leading-relaxed outline-none transition-colors placeholder:text-muted-foreground focus:border-brand-green"
              />
            </div>

            <label className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) =>
                  setForm({ ...form, published: e.target.checked })
                }
                className="h-5 w-5 cursor-pointer accent-[#10b981]"
              />
              <span className="font-medium">
                Published{" "}
                <span className="text-sm text-muted-foreground">
                  (uncheck to save as draft)
                </span>
              </span>
            </label>

            <motion.button
              type="submit"
              disabled={saving || uploading}
              className="rounded-lg bg-brand-green px-8 py-3 font-medium text-white shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-opacity hover:bg-[#059669] disabled:opacity-60"
              whileHover={{ scale: saving ? 1 : 1.02 }}
              whileTap={{ scale: saving ? 1 : 0.95 }}
            >
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Post"
                  : "Publish Post"}
            </motion.button>
          </form>
        </section>
      )}

      {/* All posts list */}
      <section className="border-t border-border">
        {posts.length === 0 ? (
          <p className="py-16 text-center text-muted-foreground">
            No posts yet. Click "New Post" and write your first one.
          </p>
        ) : (
          posts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative flex items-center gap-4 border-b border-border px-2 py-6 transition-all duration-300 hover:border-brand-green/60 hover:pl-5"
            >
              {post.image_url ? (
                <img
                  src={post.image_url}
                  alt=""
                  className="h-16 w-24 shrink-0 rounded-lg object-cover"
                />
              ) : (
                <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-xs text-muted-foreground">
                  No image
                </div>
              )}

              <div className="min-w-0 flex-1">
                <p className="truncate font-heading text-lg font-bold transition-colors group-hover:text-brand-green">
                  {post.title}
                </p>
                <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-wider text-muted-foreground">
                  {post.tag && (
                    <span className="text-brand-green">{post.tag}</span>
                  )}
                  <span className="font-mono normal-case tracking-normal">
                    /{post.slug}
                  </span>
                  <span>
                    {new Date(post.created_at).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                  <span
                    className={
                      post.published ? "text-brand-green" : "text-yellow-400"
                    }
                  >
                    {post.published ? "Published" : "Draft"}
                  </span>
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  onClick={() => togglePublished(post)}
                  title={post.published ? "Unpublish" : "Publish"}
                  className="rounded-full p-2.5 text-muted-foreground transition-colors hover:bg-white/5 hover:text-brand-green"
                >
                  {post.published ? (
                    <Eye className="h-5 w-5" />
                  ) : (
                    <EyeOff className="h-5 w-5" />
                  )}
                </button>
                <button
                  onClick={() => startEdit(post)}
                  title="Edit post"
                  className="rounded-full p-2.5 text-muted-foreground transition-colors hover:bg-white/5 hover:text-blue-400"
                >
                  <Pencil className="h-5 w-5" />
                </button>
                <button
                  onClick={() => handleDelete(post)}
                  title="Delete post"
                  className="rounded-full p-2.5 text-muted-foreground transition-colors hover:bg-white/5 hover:text-danger"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          ))
        )}
      </section>

      {/* Subscribers list */}
      <section className="mt-16">
        <h2 className="font-heading text-2xl font-bold">
          Subscribers{" "}
          <span className="text-brand-green">({subscribers.length})</span>
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          These emails receive a mail whenever you publish a new post.
        </p>

        <div className="mt-6 border-t border-border">
          {subscribers.length === 0 ? (
            <p className="py-10 text-center text-muted-foreground">
              No subscribers yet.
            </p>
          ) : (
            subscribers.map((sub) => (
              <div
                key={sub.id}
                className="group flex items-center gap-4 border-b border-border px-2 py-4 transition-all duration-300 hover:border-brand-green/60 hover:pl-5"
              >
                <Mail className="h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-brand-green" />
                <span className="min-w-0 flex-1 truncate font-mono text-sm">
                  {sub.email}
                </span>
                <span className="hidden text-xs text-muted-foreground sm:block">
                  {new Date(sub.created_at).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
                <button
                  onClick={() => deleteSubscriber(sub)}
                  title="Remove subscriber"
                  className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-white/5 hover:text-danger"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}