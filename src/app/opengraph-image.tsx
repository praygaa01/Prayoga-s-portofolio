import { ImageResponse } from "next/og";
import { siteConfig } from "@/content/site-config";
import { bars, maxValue, peakIndex } from "@/lib/signal";

export const alt = `${siteConfig.name}, ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  // Every third bar is enough at this size. The highest one is always kept.
  const shown = bars.filter((_, i) => i % 3 === peakIndex % 3);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#08090b", color: "#f4f4f4" }}>
        <div style={{ display: "flex", flexDirection: "column", padding: "64px 64px 0" }}>
          <div style={{ fontSize: 76, letterSpacing: -3, lineHeight: 1.02, maxWidth: 1000 }}>{siteConfig.name}</div>
          <div style={{ fontSize: 34, color: "#92969f", marginTop: 20 }}>{`${siteConfig.role}. Also ${siteConfig.artistName}.`}</div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", height: 270, padding: "0 64px" }}>
          {shown.map((bar, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                marginRight: 3,
                height: Math.max((bar.value / maxValue) * 260, 2),
                background: bar.value === maxValue ? "#c5ec4f" : "#545964",
              }}
            />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
