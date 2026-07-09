import { test, expect } from "@playwright/test";

// Тестҳо барои ҲАМАИ 22 конвенсияи Next.js 16.
// Ҳар як тест як конвенсияро тафтиш мекунад (аз рӯи data-testid, URL ё HTTP status).

// ─────────────────────────── Асоси Routing ───────────────────────────
test.describe("Асоси Routing", () => {
  test("page + layout + template дар саҳифаи асосӣ", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("home")).toBeVisible(); // page.tsx
    await expect(page.getByRole("heading", { name: /22 конвенсия/ })).toBeVisible();
    // layout.tsx — навбари болои умумӣ дар ҳама саҳифаҳо ҳаст
    await expect(page.getByRole("link", { name: "Next.js 16 Lab" })).toBeVisible();
  });
});

// ─────────────────────────── Ҳолати Махсус ───────────────────────────
test.describe("Ҳолати Махсус", () => {
  test("loading.tsx — саҳифаи сует дар охир мундариҷаро нишон медиҳад", async ({ page }) => {
    await page.goto("/slow");
    await expect(page.getByTestId("slow")).toBeVisible({ timeout: 10_000 });
    await expect(page.getByText(/пас аз 2 сония/)).toBeVisible();
  });

  test("error.tsx — Error Boundary хаторо дастгир мекунад", async ({ page }) => {
    await page.goto("/crash");
    await page.getByRole("button", { name: /Хато парто/ }).click();
    await expect(page.getByTestId("error")).toBeVisible();
    await expect(page.getByRole("button", { name: /Аз нав кӯшиш/ })).toBeVisible();
  });

  test("not-found.tsx — notFound() 404-ро нишон медиҳад", async ({ page }) => {
    await page.goto("/blog/no-such-post");
    await expect(page.getByTestId("not-found")).toBeVisible();
  });

  test("unauthorized.tsx — role=guest 401", async ({ page }) => {
    await page.goto("/secure?role=guest");
    await expect(page.getByTestId("unauthorized")).toBeVisible();
    await expect(page.getByText("401")).toBeVisible();
  });

  test("forbidden.tsx — role=user 403", async ({ page }) => {
    await page.goto("/secure?role=user");
    await expect(page.getByTestId("forbidden")).toBeVisible();
    await expect(page.getByText("403")).toBeVisible();
  });

  test("default.tsx — слоти @team fallback дорад", async ({ page }) => {
    // Кушодани мустақими /dashboard/settings default-и children-ро санҷида
    // ва слоти @team-ро нишон медиҳад (page ё default)
    await page.goto("/dashboard/settings");
    await expect(page.getByTestId("dashboard-layout")).toBeVisible();
    await expect(page.getByTestId("team-settings")).toBeVisible();
  });
});

// ─────────────────────────── Backend & Server ───────────────────────────
test.describe("Backend & Server", () => {
  test("route.ts — GET ва POST", async ({ request }) => {
    const get = await request.get("/api/hello?name=Ali");
    expect(get.status()).toBe(200);
    expect(await get.json()).toEqual({ message: "Салом, Ali!", method: "GET" });

    const post = await request.post("/api/hello", { data: { x: 1 } });
    expect(post.status()).toBe(201);
    expect(await post.json()).toEqual({ received: { x: 1 }, method: "POST" });
  });

  test("proxy.ts — header илова мекунад", async ({ request }) => {
    const res = await request.get("/");
    expect(res.headers()["x-powered-by-proxy"]).toBe("next-16-demo");
  });

  test("proxy.ts — /old-home ба / redirect мекунад", async ({ request }) => {
    const res = await request.get("/old-home", { maxRedirects: 0 });
    expect([307, 308]).toContain(res.status());
    expect(res.headers()["location"]).toMatch(/\/$/);
  });
});

// ─────────────────────────── Мониторинг ───────────────────────────
test.describe("Мониторинг", () => {
  test("instrumentation-client.ts — дар console чоп мекунад", async ({ page }) => {
    const logs: string[] = [];
    page.on("console", (msg) => logs.push(msg.text()));
    await page.goto("/");
    // Клик барои сар кардани навигатсия (onRouterTransitionStart)
    await page.getByRole("link", { name: /Blog/ }).click();
    await expect(page.getByTestId("blog-post")).toBeVisible();
    expect(logs.some((l) => l.includes("[instrumentation-client]"))).toBeTruthy();
  });
});

// ─────────────────────────── Намунаи Роутинг ───────────────────────────
test.describe("Намунаи Роутинг", () => {
  test("[slug] — роути динамикӣ", async ({ page }) => {
    await page.goto("/blog/hello-world");
    await expect(page.getByTestId("blog-post")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Салом, Дунё!" })).toBeVisible();
  });

  test("(marketing) — гурӯҳ ба URL дохил намешавад", async ({ page }) => {
    await page.goto("/about");
    await expect(page).toHaveURL(/\/about$/); // на /marketing/about
    await expect(page.getByTestId("marketing-layout")).toBeVisible();
    await expect(page.getByTestId("about")).toBeVisible();
  });

  test("@team — роути параллелӣ (ду слот)", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByTestId("dashboard")).toBeVisible(); // slot children
    await expect(page.getByTestId("team-slot")).toBeVisible(); // slot @team
  });

  test("(.)photo — интерсепт: модал ҳангоми клики нарм", async ({ page }) => {
    await page.goto("/feed");
    await page.getByRole("link", { name: "#1" }).click();
    await expect(page.getByTestId("photo-modal")).toBeVisible(); // модал!
    await expect(page).toHaveURL(/\/feed\/photo\/1$/);
  });

  test("(.)photo — кушодани мустақим саҳифаи пурраро медиҳад", async ({ page }) => {
    await page.goto("/feed/photo/2");
    await expect(page.getByTestId("photo-page")).toBeVisible(); // саҳифаи пурра
    await expect(page.getByTestId("photo-modal")).toHaveCount(0);
  });
});

// ─────────────────────────── Дигар Конвенсия ───────────────────────────
test.describe("Дигар Конвенсия", () => {
  test("public/ — расми статикӣ бор мешавад", async ({ page, request }) => {
    await page.goto("/");
    const img = page.locator('img[src*="globe.svg"]');
    await expect(img).toBeVisible();
    const asset = await request.get("/globe.svg");
    expect(asset.status()).toBe(200);
  });

  test("mdx-components.tsx — саҳифаи .mdx render мешавад", async ({ page }) => {
    await page.goto("/docs");
    await expect(page.getByRole("heading", { name: "Саҳифаи MDX" })).toBeVisible();
  });

  test("sitemap.ts — sitemap.xml тавлид мешавад", async ({ request }) => {
    const res = await request.get("/sitemap.xml");
    expect(res.status()).toBe(200);
    const body = await res.text();
    expect(body).toContain("<urlset");
    expect(body).toContain("example.com");
  });
});

// ─────────────────────────── Route Segment Config ───────────────────────────
test.describe("Route Segment Config", () => {
  test("blog/[slug] эзоҳи revalidate-ро нишон медиҳад", async ({ page }) => {
    await page.goto("/blog/hello-world");
    await expect(page.getByText(/revalidate = 3600/)).toBeVisible();
  });
});
