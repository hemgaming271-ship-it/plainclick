import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

const LIVE = {
  NEXT_PUBLIC_RELEASE_AVAILABLE: "true",
  NEXT_PUBLIC_CHECKOUT_ENABLED: "true",
  NEXT_PUBLIC_RELEASE_NOTARIZED: "false",
  NEXT_PUBLIC_RELEASE_VERSION: "1.0.0",
  NEXT_PUBLIC_RELEASE_SHA256: "be0919723e7242ee94d8fccbedae53d348984a91e1f8ad0722e65a636a7c6be7",
  NEXT_PUBLIC_DOWNLOAD_URL: "https://github.com/hemgaming271-ship-it/plainclick/releases/latest/download/PlainClick.zip",
  NEXT_PUBLIC_DODO_PAYMENT_LINK: "https://checkout.dodopayments.com/buy/pdt_test?quantity=1",
  NEXT_PUBLIC_SITE_URL: "https://plainclick.pages.dev",
};

async function render(env: Record<string, string>, page: string) {
  vi.resetModules();
  for (const [k, v] of Object.entries(env)) vi.stubEnv(k, v);
  const mod = await import(`@/app/${page}`);
  return renderToStaticMarkup(createElement(mod.default));
}

/** Every <a> whose text contains `label`, as [href, text]. */
function links(html: string, label: string) {
  return [...html.matchAll(/<a[^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/gs)]
    .map((m) => [m[1], m[2].replace(/<[^>]+>/g, "")] as const)
    .filter(([, text]) => text.includes(label));
}

afterEach(() => vi.unstubAllEnvs());

describe("trial path with a public release", () => {
  for (const page of ["page", "pricing/page"]) {
    it(`${page}: Start trial goes to the download, never to checkout, with a first-launch link`, async () => {
      const html = await render(LIVE, page);
      const trial = links(html, "Start 7-day free trial");
      expect(trial.length).toBeGreaterThan(0);
      for (const [href] of trial) expect(href).toBe("/download#get");
      expect(links(html, "What to expect on first launch").map(([h]) => h)).toContain("/download#first-launch");
      expect(links(html, "Buy").some(([h]) => h.includes("checkout.dodopayments.com"))).toBe(true);
    });
  }

  it("download page: compatibility and signing status come before install details; trial and activation are separate", async () => {
    const html = await render(LIVE, "download/page");
    const at = (s: string) => html.indexOf(s);
    expect(at('id="get"')).toBeGreaterThan(-1);
    expect(at("Before you install")).toBeLessThan(at('id="first-launch"'));
    expect(at("not notarized by Apple")).toBeLessThan(at('id="first-launch"'));
    expect(at("macOS 14 Sonoma or later")).toBeLessThan(at('id="first-launch"'));
    expect(at('id="first-launch"')).toBeLessThan(at('id="activate"'));
    expect(at('id="activate"')).toBeLessThan(at('id="open-anyway"'));
    expect(html).toContain("Your 7-day trial starts with that first click");
    expect(html).toContain('href="https://github.com/hemgaming271-ship-it/plainclick/releases/latest/download/PlainClick.zip"');
  });
});

describe("before a release exists", () => {
  it("shows no trial button anywhere", async () => {
    const env = { ...LIVE, NEXT_PUBLIC_RELEASE_AVAILABLE: "false", NEXT_PUBLIC_CHECKOUT_ENABLED: "false" };
    for (const page of ["page", "pricing/page"]) {
      expect(links(await render(env, page), "Start 7-day free trial")).toEqual([]);
    }
  });
});

describe("homepage privacy summary", () => {
  it("covers licensing and optional GitHub update checks", async () => {
    const html = await render(LIVE, "page");
    expect(html).toContain("Dodo Payments");
    expect(html).toContain("GitHub");
    expect(html).toContain("PlainClick/1.0.0");
    expect(html).toContain("IP address");
  });
});
