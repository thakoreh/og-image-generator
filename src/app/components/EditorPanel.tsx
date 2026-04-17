"use client";

import React from "react";
import type { OGConfig, OGTemplate } from "../types";
import { DEFAULT_TEMPLATES } from "../types";

const SIZE_PRESETS = [
  { label: "OG (1200×630)", w: 1200, h: 630 },
  { label: "Twitter Large (1200×675)", w: 1200, h: 675 },
  { label: "Twitter Summary (600×335)", w: 600, h: 335 },
  { label: "Square (1080×1080)", w: 1080, h: 1080 },
  { label: "Story (1080×1920)", w: 1080, h: 1920 },
];

export default function EditorPanel({
  config,
  onChange,
}: {
  config: OGConfig;
  onChange: (update: Partial<OGConfig>) => void;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 20,
      }}
    >
      {/* Templates */}
      <div>
        <label
          style={{
            display: "block",
            fontSize: 13,
            fontWeight: 600,
            color: "var(--heading)",
            marginBottom: 8,
          }}
        >
          Template
        </label>
        <div data-grid="templates">
          {DEFAULT_TEMPLATES.map((t) => (
            <div
              key={t.id}
              className={`template-card ${config.template.id === t.id ? "active" : ""}`}
              onClick={() => onChange({ template: t })}
              style={{ height: 60 }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  background: t.bgGradient,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span
                  style={{
                    color: t.textColor,
                    fontSize: 10,
                    fontWeight: 600,
                    opacity: 0.8,
                  }}
                >
                  {t.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Text inputs */}
      <div>
        <label style={labelStyle}>
          Title
          <span style={counterStyle}>{config.title.length}</span>
        </label>
        <input
          type="text"
          value={config.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="Your awesome title"
          maxLength={80}
          style={inputStyle}
        />
      </div>

      <div>
        <label style={labelStyle}>Subtitle</label>
        <textarea
          value={config.subtitle}
          onChange={(e) => onChange({ subtitle: e.target.value })}
          placeholder="A brief description or tagline"
          maxLength={160}
          rows={2}
          style={{ ...inputStyle, resize: "vertical", minHeight: 64 }}
        />
      </div>

      <div>
        <label style={labelStyle}>Author / Brand</label>
        <input
          type="text"
          value={config.author}
          onChange={(e) => onChange({ author: e.target.value })}
          placeholder="e.g. @yourbrand"
          style={inputStyle}
        />
      </div>

      {/* Size preset */}
      <div>
        <label style={labelStyle}>Size Preset</label>
        <select
          value={`${config.width}x${config.height}`}
          onChange={(e) => {
            const preset = SIZE_PRESETS.find((s) => `${s.w}x${s.h}` === e.target.value);
            if (preset) onChange({ width: preset.w, height: preset.h });
          }}
          style={{ ...inputStyle, cursor: "pointer" }}
        >
          {SIZE_PRESETS.map((s) => (
            <option key={`${s.w}x${s.h}`} value={`${s.w}x${s.h}`}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      {/* Font size sliders */}
      <div>
        <label style={labelStyle}>
          Title Size: {config.template.fontSize}px
        </label>
        <input
          type="range"
          min={28}
          max={72}
          value={config.template.fontSize}
          onChange={(e) =>
            onChange({
              template: { ...config.template, fontSize: Number(e.target.value) },
            })
          }
          style={{ width: "100%", accentColor: "var(--primary)" }}
        />
      </div>

      {/* Pattern */}
      <div>
        <label style={labelStyle}>Background Pattern</label>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {(["none", "dots", "grid", "diagonal", "circles"] as const).map((p) => (
            <button
              key={p}
              onClick={() => onChange({ template: { ...config.template, pattern: p } })}
              style={{
                padding: "6px 14px",
                borderRadius: "var(--radius)",
                border:
                  config.template.pattern === p
                    ? "2px solid var(--primary)"
                    : "1px solid var(--border)",
                background:
                  config.template.pattern === p ? "var(--primary-light)" : "transparent",
                color:
                  config.template.pattern === p ? "var(--primary)" : "var(--body)",
                cursor: "pointer",
                fontSize: 13,
                fontWeight: 500,
              }}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Custom colors */}
      <div style={{ display: "flex", gap: 12 }}>
        <div style={{ flex: 1 }}>
          <label style={labelStyle}>Background Override</label>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input
              type="color"
              value={config.customBg || "#635bff"}
              onChange={(e) => onChange({ customBg: e.target.value })}
              style={{ width: 40, height: 36 }}
            />
            {config.customBg && (
              <button
                onClick={() => onChange({ customBg: "" })}
                style={{
                  fontSize: 11,
                  color: "var(--danger)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Reset
              </button>
            )}
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <label style={labelStyle}>Text Color Override</label>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input
              type="color"
              value={config.customTextColor || "#ffffff"}
              onChange={(e) => onChange({ customTextColor: e.target.value })}
              style={{ width: 40, height: 36 }}
            />
            {config.customTextColor && (
              <button
                onClick={() => onChange({ customTextColor: "" })}
                style={{
                  fontSize: 11,
                  color: "var(--danger)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: 13,
  fontWeight: 600,
  color: "var(--heading)",
  marginBottom: 6,
};

const counterStyle: React.CSSProperties = {
  float: "right",
  fontWeight: 400,
  color: "var(--body)",
  fontSize: 12,
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px 14px",
  borderRadius: "var(--radius)",
  border: "1px solid var(--border)",
  background: "var(--card)",
  color: "var(--heading)",
  fontSize: 14,
  fontFamily: "inherit",
};
