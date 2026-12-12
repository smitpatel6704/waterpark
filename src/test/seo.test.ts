import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { OG_IMAGE_URL, SEO_JSON_LD, SEO_META, SITE_URL } from "@/lib/seo";

const PUBLIC_DIR = resolve(process.cwd(), "public");

describe("SEO configuration and static crawl assets", () => {
  it("provides search-friendly title, description, and canonical site metadata", () => {
    expect(SEO_META.title.length).toBeGreaterThan(25);
    expect(SEO_META.title.length).toBeLessThanOrEqual(70);
    expect(SEO_META.description.length).toBeGreaterThan(80);
    expect(SEO_META.description.length).toBeLessThanOrEqual(160);
    expect(SITE_URL).toBe("https://aquatown.in");
    expect(OG_IMAGE_URL).toBe("https://aquatown.in/og-image.png");
  });

  it("produces valid JSON-LD graph for site, park, and launch event", () => {
    const serialized = JSON.stringify(SEO_JSON_LD);
    const parsed = JSON.parse(serialized) as {
      "@graph": Array<Record<string, unknown>>;
    };
    const types = parsed["@graph"].flatMap((node) =>
      Array.isArray(node["@type"])
        ? (node["@type"] as string[])
        : [node["@type"] as string],
    );

    expect(types).toContain("WebSite");
    expect(types).toContain("AmusementPark");
    expect(types).toContain("TouristAttraction");
    expect(types).toContain("Event");
    expect(types).not.toContain("FAQPage");
  });

  it("includes sitemap reference in robots.txt and matching static files in public/", () => {
    const robots = readFileSync(resolve(PUBLIC_DIR, "robots.txt"), "utf8");
    const sitemap = readFileSync(resolve(PUBLIC_DIR, "sitemap.xml"), "utf8");
    const manifest = JSON.parse(
      readFileSync(resolve(PUBLIC_DIR, "manifest.json"), "utf8"),
    ) as {
      icons: Array<{ src: string }>;
    };

    expect(robots).toContain("Allow: /");
    expect(robots).toContain("Sitemap: https://aquatown.in/sitemap.xml");
    expect(sitemap).toContain("<loc>https://aquatown.in/</loc>");
    expect(sitemap).toContain("https://aquatown.in/og-image.png");

    expect(existsSync(resolve(PUBLIC_DIR, "og-image.png"))).toBe(true);
    for (const icon of manifest.icons) {
      expect(existsSync(resolve(PUBLIC_DIR, icon.src.replace(/^\//, "")))).toBe(
        true,
      );
    }
  });
});
