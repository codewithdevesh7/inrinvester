import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { title, description, slug, image_url } = await request.json();

    // Only the logged-in admin can trigger emails
    const authHeader = request.headers.get("authorization") || "";
    const token = authHeader.replace("Bearer ", "");

    const supabaseAuth = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );

    const { data: userData, error: userError } =
      await supabaseAuth.auth.getUser(token);

    if (userError || !userData.user) {
      return NextResponse.json({ error: "Not authorised" }, { status: 401 });
    }

    // Read all subscribers with the service key (server only)
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY
    );

    const { data: subscribers, error } = await supabaseAdmin
      .from("subscribers")
      .select("email");

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    if (!subscribers || subscribers.length === 0) {
      return NextResponse.json({ sent: 0, message: "No subscribers yet" });
    }

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const postUrl = siteUrl + "/posts/" + slug;

    const html =
      "<div style='font-family: Arial, sans-serif; background:#0a0f1e; color:#f1f5f9; padding:32px;'>" +
      (image_url
        ? "<img src='" + image_url + "' style='width:100%; border-radius:12px; margin-bottom:24px;' />"
        : "") +
      "<p style='color:#10b981; text-transform:uppercase; letter-spacing:2px; font-size:12px;'>New post on Inrinvester</p>" +
      "<h1 style='font-size:28px; margin:8px 0;'>" + title + "</h1>" +
      (description
        ? "<p style='color:#94a3b8; line-height:1.7;'>" + description + "</p>"
        : "") +
      "<a href='" + postUrl + "' style='display:inline-block; margin-top:20px; background:#10b981; color:#ffffff; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:bold;'>Read the post</a>" +
      "<p style='color:#475569; font-size:12px; margin-top:32px;'>You received this because you subscribed on Inrinvester. For education only, not financial advice.</p>" +
      "</div>";

    // Send one email per subscriber via Resend
    let sent = 0;
    for (const sub of subscribers) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + process.env.RESEND_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Inrinvester <onboarding@resend.dev>",
          to: [sub.email],
          subject: title,
          html: html,
        }),
      });
      if (res.ok) sent++;
    }

    return NextResponse.json({ sent: sent, total: subscribers.length });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}