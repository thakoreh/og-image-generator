"use client";

import React, { useState } from "react";
import OGCanvas from "./components/OGCanvas";
import EditorPanel from "./components/EditorPanel";
import { DEFAULT_TEMPLATES } from "./types";
import type { OGConfig } from "./types";

const DEFAULT_CONFIG: OGConfig = {
  title: "Build Faster with AI Tools",
  subtitle: "Discover, compare, and integrate the best AI tools for your workflow",
  author: "@neuralstackly",
  template: DEFAULT_TEMPLATES[0],
  width: 1200,
  height: 630,
  customBg: "",
  customTextColor: "",
};

export default function Home() {
  const [dark, setDark] = useState(false);
  const [config, setConfig] = useState<OGConfig>(DEFAULT_CONFIG);
  const [mobileMenu, setMobileMenu] = useState(false);

  const toggleTheme = () => {
    setDark(!dark);
    document.documentElement.classList.toggle("dark");
  };

  const updateConfig = (update: Partial<OGConfig>) => {
    setConfig((prev) => ({ ...prev, ...update }));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg)",
        fontFamily: "Inter, -apple-system, system-ui, sans-serif",
      }}
    >
      {/* Nav */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "var(--bg)",
          borderBottom: "1px solid var(--border)",
          padding: "0 24px",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 60,
          }}
        >
          <a
            href="/og-image-generator/"
            style={{
              color: "var(--heading)",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: 18,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span style={{ fontSize: 24 }}>🖼️</span> OG Image Generator
          </a>
          <div className="desktop-nav">
            <a href="#features" style={navLinkStyle}>Features</a>
            <a href="#pricing" style={navLinkStyle}>Pricing</a>
            <a href="#editor" style={navLinkStyle}>Open Editor</a>
            <button onClick={toggleTheme} style={themeBtnStyle}>
              {dark ? "☀️" : "🌙"}
            </button>
          </div>
          <button
            className="mobile-hamburger"
            onClick={() => setMobileMenu(!mobileMenu)}
            style={{ background: "none", border: "none", fontSize: 24, color: "var(--heading)", cursor: "pointer" }}
          >
            {mobileMenu ? "✕" : "☰"}
          </button>
        </div>
        {mobileMenu && (
          <div
            className="mobile-menu-dropdown"
            style={{
              flexDirection: "column",
              gap: 12,
              padding: "12px 0 20px",
              borderTop: "1px solid var(--border)",
            }}
          >
            <a href="#features" onClick={() => setMobileMenu(false)} style={navLinkStyle}>Features</a>
            <a href="#pricing" onClick={() => setMobileMenu(false)} style={navLinkStyle}>Pricing</a>
            <a href="#editor" onClick={() => setMobileMenu(false)} style={navLinkStyle}>Open Editor</a>
            <button onClick={toggleTheme} style={{ ...themeBtnStyle, width: "100%", textAlign: "left" }}>
              {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section
        style={{
          textAlign: "center",
          padding: "80px 24px 60px",
          background: "var(--bg-dark)",
        }}
      >
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <p
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "var(--primary)",
              textTransform: "uppercase" as const,
              letterSpacing: "0.08em",
              marginBottom: 16,
            }}
          >
            Free OG Image Generator
          </p>
          <h1 style={{ fontSize: 42, lineHeight: 1.15, marginBottom: 20, color: "var(--heading)" }}>
            Create Stunning Open Graph Images in Seconds
          </h1>
          <p style={{ fontSize: 18, color: "var(--body)", maxWidth: 540, margin: "0 auto 32px" }}>
            Design beautiful social media previews for Twitter, Facebook, LinkedIn, and Slack.
            No design skills needed. 8 templates, real-time preview, instant download.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="#editor"
              style={{
                padding: "14px 32px",
                background: "var(--primary)",
                color: "#fff",
                borderRadius: "var(--radius)",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: 15,
              }}
            >
              Start Creating
            </a>
            <a
              href="#features"
              style={{
                padding: "14px 32px",
                background: "transparent",
                color: "var(--heading)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: 15,
              }}
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: "40px 24px", borderBottom: "1px solid var(--border)" }}>
        <div data-grid="stats" style={{ maxWidth: 800, margin: "0 auto" }}>
          {[
            { val: "0+", label: "Images Generated" },
            { val: "0+", label: "Happy Users" },
            { val: "8", label: "Templates" },
            { val: "5", label: "Size Presets" },
          ].map((s) => (
            <div key={s.label}>
              <div style={{ fontSize: 28, fontWeight: 700, color: "var(--heading)" }}>{s.val}</div>
              <div style={{ fontSize: 13, color: "var(--body)", marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <p style={{ ...badgeStyle }}>Features</p>
          <h2 style={{ fontSize: 32, textAlign: "center", marginBottom: 12, color: "var(--heading)" }}>
            Everything You Need
          </h2>
          <p style={{ textAlign: "center", color: "var(--body)", marginBottom: 48 }}>
            Design perfect social preview images without leaving your browser.
          </p>
          <div data-grid="features">
            {[
              {
                icon: "🎨",
                title: "8 Premium Templates",
                desc: "Gradient backgrounds from Stripe Purple to Midnight Blue. Pick one and customize.",
              },
              {
                icon: "📐",
                title: "Multiple Sizes",
                desc: "OG (1200×630), Twitter Large, Twitter Summary, Square, and Story formats.",
              },
              {
                icon: "⬇️",
                title: "Instant Download",
                desc: "Export as PNG with one click. Or copy directly to clipboard for quick sharing.",
              },
              {
                icon: "✏️",
                title: "Live Preview",
                desc: "See your OG image update in real-time as you type and adjust settings.",
              },
              {
                icon: "🔤",
                title: "Custom Typography",
                desc: "Adjust title size, add subtitles and author badges. Full control over text layout.",
              },
              {
                icon: "🌓",
                title: "Dark Mode",
                desc: "Comfortable editing at night. Toggle between light and dark themes anytime.",
              },
            ].map((f) => (
              <div
                key={f.title}
                style={{
                  padding: 28,
                  borderRadius: "var(--radius-lg)",
                  border: "1px solid var(--border)",
                  background: "var(--card)",
                }}
              >
                <div style={{ fontSize: 28, marginBottom: 12 }}>{f.icon}</div>
                <h3 style={{ fontSize: 16, marginBottom: 8, color: "var(--heading)" }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: "var(--body)", lineHeight: 1.5 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editor */}
      <section
        id="editor"
        style={{ padding: "80px 24px", background: "var(--bg-dark)" }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p style={{ ...badgeStyle }}>Editor</p>
          <h2 style={{ fontSize: 32, textAlign: "center", marginBottom: 8, color: "var(--heading)" }}>
            Craft Your OG Image
          </h2>
          <p style={{ textAlign: "center", color: "var(--body)", marginBottom: 40 }}>
            Pick a template, customize text, download. Done in under 30 seconds.
          </p>
          <div data-grid="editor">
            <div
              style={{
                padding: 24,
                borderRadius: "var(--radius-lg)",
                border: "1px solid var(--border)",
                background: "var(--card)",
                maxHeight: "80vh",
                overflowY: "auto",
              }}
            >
              <EditorPanel config={config} onChange={updateConfig} />
            </div>
            <div>
              <OGCanvas config={config} />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <p style={{ ...badgeStyle }}>Pricing</p>
          <h2 style={{ fontSize: 32, textAlign: "center", marginBottom: 12, color: "var(--heading)" }}>
            Simple, Transparent Pricing
          </h2>
          <p style={{ textAlign: "center", color: "var(--body)", marginBottom: 40 }}>
            Start free, upgrade when you need more.
          </p>
          <div data-grid="pricing">
            {/* Free */}
            <div
              style={{
                padding: 32,
                borderRadius: "var(--radius-lg)",
                border: "1px solid var(--border)",
                background: "var(--card)",
              }}
            >
              <h3 style={{ fontSize: 20, color: "var(--heading)", marginBottom: 4 }}>Free</h3>
              <p style={{ fontSize: 13, color: "var(--body)", marginBottom: 16 }}>
                Perfect for personal projects and quick images.
              </p>
              <p style={{ fontSize: 32, fontWeight: 700, color: "var(--heading)", marginBottom: 20 }}>
                $0 <span style={{ fontSize: 14, fontWeight: 400, color: "var(--body)" }}>forever</span>
              </p>
              {[
                "Unlimited image generation",
                "8 premium templates",
                "All size presets",
                "PNG download",
                "Copy to clipboard",
              ].map((f) => (
                <p key={f} style={{ fontSize: 14, color: "var(--body)", padding: "4px 0" }}>
                  ✓ {f}
                </p>
              ))}
              <button
                style={{
                  width: "100%",
                  marginTop: 20,
                  padding: "12px 0",
                  background: "var(--bg-dark)",
                  color: "var(--heading)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius)",
                  cursor: "pointer",
                  fontWeight: 600,
                  fontSize: 14,
                }}
              >
                Get Started Free
              </button>
            </div>
            {/* Pro */}
            <div
              style={{
                padding: 32,
                borderRadius: "var(--radius-lg)",
                border: "2px solid var(--primary)",
                background: "var(--card)",
                boxShadow: "var(--shadow-card-hover)",
                position: "relative" as const,
              }}
            >
              <span
                style={{
                  position: "absolute",
                  top: -12,
                  right: 20,
                  background: "var(--primary)",
                  color: "#fff",
                  fontSize: 11,
                  fontWeight: 600,
                  padding: "4px 12px",
                  borderRadius: 20,
                }}
              >
                Most Popular
              </span>
              <h3 style={{ fontSize: 20, color: "var(--heading)", marginBottom: 4 }}>Pro</h3>
              <p style={{ fontSize: 13, color: "var(--body)", marginBottom: 16 }}>
                For professionals and teams who need more.
              </p>
              <p style={{ fontSize: 32, fontWeight: 700, color: "var(--heading)", marginBottom: 20 }}>
                $9 <span style={{ fontSize: 14, fontWeight: 400, color: "var(--body)" }}>/month</span>
              </p>
              {[
                "Everything in Free",
                "Custom brand colors & fonts",
                "Template builder",
                "Bulk generation (API)",
                "Remove watermark",
                "Priority support",
              ].map((f) => (
                <p key={f} style={{ fontSize: 14, color: "var(--body)", padding: "4px 0" }}>
                  ✓ {f}
                </p>
              ))}
              <button
                style={{
                  width: "100%",
                  marginTop: 20,
                  padding: "12px 0",
                  background: "var(--primary)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "var(--radius)",
                  cursor: "pointer",
                  fontWeight: 600,
                  fontSize: 14,
                }}
              >
                Upgrade to Pro
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "80px 24px", background: "var(--bg-dark)" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <p style={{ ...badgeStyle }}>FAQ</p>
          <h2 style={{ fontSize: 32, textAlign: "center", marginBottom: 40, color: "var(--heading)" }}>
            Frequently Asked Questions
          </h2>
          <FAQAccordion />
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "80px 24px",
          textAlign: "center",
          background: "var(--primary-subtle)",
        }}
      >
        <h2 style={{ fontSize: 32, color: "var(--heading)", marginBottom: 16 }}>
          Ready to Create Your OG Image?
        </h2>
        <p style={{ color: "var(--body)", marginBottom: 28 }}>
          Join thousands of developers creating beautiful social previews.
        </p>
        <a
          href="#editor"
          style={{
            display: "inline-block",
            padding: "14px 40px",
            background: "var(--primary)",
            color: "#fff",
            borderRadius: "var(--radius)",
            textDecoration: "none",
            fontWeight: 600,
            fontSize: 15,
          }}
        >
          Start Creating — It&apos;s Free
        </a>
      </section>

      {/* Footer */}
      <footer
        style={{
          padding: "40px 24px",
          borderTop: "1px solid var(--border)",
        }}
      >
        <div data-grid="footer" style={{ maxWidth: 900, margin: "0 auto" }}>
          <div>
            <p style={{ fontWeight: 700, color: "var(--heading)", marginBottom: 8 }}>
              🖼️ OG Image Generator
            </p>
            <p style={{ fontSize: 13, color: "var(--body)" }}>
              Create beautiful Open Graph images for free. No sign-up required.
            </p>
          </div>
          <div>
            <p style={{ fontWeight: 600, color: "var(--heading)", marginBottom: 8 }}>Product</p>
            {["Editor", "Features", "Pricing"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                style={{ display: "block", fontSize: 13, color: "var(--body)", padding: "3px 0", textDecoration: "none" }}
              >
                {l}
              </a>
            ))}
          </div>
          <div>
            <p style={{ fontWeight: 600, color: "var(--heading)", marginBottom: 8 }}>Legal</p>
            {["Privacy Policy", "Terms of Service"].map((l) => (
              <p key={l} style={{ fontSize: 13, color: "var(--body)", padding: "3px 0" }}>
                {l}
              </p>
            ))}
          </div>
        </div>
        <p
          style={{
            textAlign: "center",
            fontSize: 12,
            color: "var(--body)",
            marginTop: 32,
          }}
        >
          © {new Date().getFullYear()} OG Image Generator. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(null);
  const faqs = [
    {
      q: "What size should my OG image be?",
      a: "The standard Open Graph image size is 1200×630 pixels. This works for Facebook, LinkedIn, and most platforms. Twitter uses 1200×675 for large cards and 600×335 for summary cards.",
    },
    {
      q: "Is this tool really free?",
      a: "Yes! The free tier includes unlimited image generation, all 8 templates, and every size preset. The Pro plan adds custom branding, API access, and bulk generation.",
    },
    {
      q: "How do I add the image to my website?",
      a: "Download the PNG, upload it to your hosting, then add <meta property=\"og:image\" content=\"YOUR_URL\" /> to your HTML head. Our companion tool, MetaTag Preview, can help you generate all the meta tags.",
    },
    {
      q: "Can I use custom fonts and colors?",
      a: "Pro users can upload custom fonts and set exact brand colors. Free users can choose from 8 curated templates and override colors using the color picker.",
    },
    {
      q: "What platforms are supported?",
      a: "The generated images work on all major platforms: Twitter/X, Facebook, LinkedIn, Slack, Discord, and Google Search. Each platform has different display sizes, which our presets handle automatically.",
    },
    {
      q: "Do I need to create an account?",
      a: "No account needed for the free tier. Just open the editor and start creating. Pro users sign in with email to access saved templates and API keys.",
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {faqs.map((faq, i) => (
        <div
          key={i}
          style={{
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-lg)",
            overflow: "hidden",
            background: "var(--card)",
          }}
        >
          <button
            onClick={() => setOpen(open === i ? null : i)}
            style={{
              width: "100%",
              padding: "16px 20px",
              background: "none",
              border: "none",
              textAlign: "left" as const,
              cursor: "pointer",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              color: "var(--heading)",
              fontWeight: 600,
              fontSize: 15,
            }}
          >
            {faq.q}
            <span style={{ fontSize: 12, color: "var(--body)" }}>
              {open === i ? "▲" : "▼"}
            </span>
          </button>
          {open === i && (
            <div
              style={{
                padding: "0 20px 16px",
                color: "var(--body)",
                fontSize: 14,
                lineHeight: 1.6,
              }}
            >
              {faq.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

const navLinkStyle: React.CSSProperties = {
  color: "var(--body)",
  textDecoration: "none",
  fontSize: 14,
  fontWeight: 500,
};

const themeBtnStyle: React.CSSProperties = {
  background: "none",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius)",
  cursor: "pointer",
  fontSize: 18,
  padding: "6px 10px",
  lineHeight: 1,
};

const badgeStyle: React.CSSProperties = {
  textAlign: "center",
  fontSize: 13,
  fontWeight: 600,
  color: "var(--primary)",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  marginBottom: 12,
};
