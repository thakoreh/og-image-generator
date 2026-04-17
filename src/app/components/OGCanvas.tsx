"use client";

import React, { useRef, useEffect, useCallback, useState } from "react";
import { toPng } from "html-to-image";
import type { OGConfig } from "../types";

const PATTERNS = {
  none: () => "",
  dots: (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    for (let x = 30; x < w; x += 30) {
      for (let y = 30; y < h; y += 30) {
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  },
  grid: (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.strokeStyle = "rgba(255,255,255,0.05)";
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 60) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += 60) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
  },
  diagonal: (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.strokeStyle = "rgba(255,255,255,0.04)";
    ctx.lineWidth = 1;
    for (let i = -h; i < w + h; i += 40) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + h, h); ctx.stroke();
    }
  },
  circles: (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.strokeStyle = "rgba(255,255,255,0.04)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.arc(w * 0.7, h * 0.3, 40 + i * 50, 0, Math.PI * 2);
      ctx.stroke();
    }
  },
};

function drawMultilineText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(" ");
  let line = "";
  let currentY = y;
  for (const word of words) {
    const test = line + word + " ";
    if (ctx.measureText(test).width > maxWidth && line !== "") {
      ctx.fillText(line.trim(), x, currentY);
      line = word + " ";
      currentY += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line.trim(), x, currentY);
  return currentY;
}

export default function OGCanvas({ config }: { config: OGConfig }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rendered, setRendered] = useState(false);

  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height } = config;
    canvas.width = width;
    canvas.height = height;

    // Background gradient
    const gradientStr = config.customBg || config.template.bgGradient;
    const match = gradientStr.match(/#[0-9a-fA-F]{6}/g);
    if (match && match.length >= 2) {
      const grad = ctx.createLinearGradient(0, 0, width, height);
      match.forEach((color: string, i: number) => {
        grad.addColorStop(i / (match.length - 1), color);
      });
      ctx.fillStyle = grad;
    } else {
      ctx.fillStyle = "#1a1a2e";
    }
    ctx.fillRect(0, 0, width, height);

    // Pattern overlay
    const patternFn = PATTERNS[config.template.pattern as keyof typeof PATTERNS];
    if (patternFn) patternFn(ctx, width, height);

    // Decorative accent bar at top
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.fillRect(0, 0, width, 4);

    const padding = 80;
    const textX = padding;
    const maxTextWidth = width - padding * 2;

    // Title
    const textColor = config.customTextColor || config.template.textColor;
    ctx.fillStyle = textColor;
    ctx.font = `700 ${config.template.fontSize}px ${config.template.fontFamily}, sans-serif`;
    const titleEndY = drawMultilineText(
      ctx,
      config.title || "Your Title Here",
      textX,
      height * 0.38,
      maxTextWidth,
      config.template.fontSize * 1.2
    );

    // Subtitle
    if (config.subtitle) {
      ctx.fillStyle = config.template.subtitleColor;
      ctx.font = `400 ${config.template.subtitleFontSize}px ${config.template.fontFamily}, sans-serif`;
      drawMultilineText(
        ctx,
        config.subtitle,
        textX,
        titleEndY + 28,
        maxTextWidth,
        config.template.subtitleFontSize * 1.4
      );
    }

    // Author badge
    if (config.author) {
      ctx.fillStyle = "rgba(255,255,255,0.15)";
      const badgeY = height - 80;
      const badgeH = 36;
      ctx.font = `500 16px ${config.template.fontFamily}, sans-serif`;
      const tw = ctx.measureText(config.author).width;
      ctx.fillRect(textX, badgeY, tw + 24, badgeH);
      ctx.fillStyle = textColor;
      ctx.fillText(config.author, textX + 12, badgeY + 24);
    }

    setRendered(true);
  }, [config]);

  useEffect(() => {
    renderCanvas();
  }, [renderCanvas]);

  const download = async () => {
    if (!canvasRef.current) return;
    const dataUrl = canvasRef.current.toDataURL("image/png");
    const link = document.createElement("a");
    link.download = "og-image.png";
    link.href = dataUrl;
    link.click();
  };

  const copyToClipboard = async () => {
    if (!canvasRef.current) return;
    try {
      const blob = await new Promise<Blob | null>((res) =>
        canvasRef.current!.toBlob(res, "image/png")
      );
      if (blob) {
        await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      }
    } catch {
      // Fallback: download
      download();
    }
  };

  const scaleFactor = Math.min(1, 600 / config.width);

  return (
    <div>
      <div
        style={{
          overflow: "hidden",
          borderRadius: "var(--radius-lg)",
          boxShadow: "var(--shadow-elevated)",
          border: "1px solid var(--border)",
        }}
      >
        <canvas
          ref={canvasRef}
          style={{
            width: config.width * scaleFactor,
            height: config.height * scaleFactor,
            display: "block",
          }}
        />
      </div>
      <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
        <button
          onClick={download}
          style={{
            flex: 1,
            padding: "12px 24px",
            background: "var(--primary)",
            color: "#fff",
            border: "none",
            borderRadius: "var(--radius)",
            cursor: "pointer",
            fontWeight: 600,
            fontSize: 14,
          }}
        >
          Download PNG
        </button>
        <button
          onClick={copyToClipboard}
          style={{
            flex: 1,
            padding: "12px 24px",
            background: "transparent",
            color: "var(--primary)",
            border: "2px solid var(--primary)",
            borderRadius: "var(--radius)",
            cursor: "pointer",
            fontWeight: 600,
            fontSize: 14,
          }}
        >
          Copy to Clipboard
        </button>
      </div>
      <p
        style={{
          marginTop: 8,
          fontSize: 12,
          color: "var(--body)",
          textAlign: "center",
        }}
      >
        {config.width} × {config.height}px
      </p>
    </div>
  );
}
