import { expect, test } from "@playwright/test";

const BOOKING = "https://hotelreconquista.es/reservas/";

test.describe("escritorio", () => {
  test.skip(({ viewport }) => Boolean(viewport && viewport.width < 800), "solo escritorio");

  test("la navegación abre habitaciones", async ({ page }) => {
    await page.goto("./");
    await page.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: "Habitaciones" }).click();
    await expect(page).toHaveURL(/habitaciones/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("96 habitaciones");
  });

  test("la barra de reserva enlaza el motor del hotel", async ({ page }) => {
    await page.goto("./");
    const link = page.locator("[data-booking-bar] [data-reserve]");
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", BOOKING);
    await expect(page.locator("[data-booking-fields]")).toBeVisible();
    await expect(page.locator("[data-mobile-reserve]")).toBeHidden();
  });

  test("la barra queda fija abajo al hacer scroll y en las páginas interiores", async ({ page }) => {
    await page.goto("./");
    const bar = page.locator("[data-booking-bar]");
    await expect(bar).toBeVisible();
    const before = await bar.boundingBox();
    const viewport = page.viewportSize();
    if (!before || !viewport) throw new Error("sin caja de la barra");
    expect(before.y + before.height).toBeGreaterThan(viewport.height - 8);
    await page.evaluate(() => window.scrollTo(0, 1400));
    const after = await bar.boundingBox();
    if (!after) throw new Error("la barra desapareció");
    expect(Math.abs(after.y - before.y)).toBeLessThan(2);
    await page.goto("./el-hotel/");
    await page.evaluate(() => window.scrollTo(0, 900));
    await expect(page.locator("[data-booking-bar]")).toBeVisible();
    const inner = await page.locator("[data-booking-bar]").boundingBox();
    const innerViewport = page.viewportSize();
    if (!inner || !innerViewport) throw new Error("sin caja interior");
    expect(inner.y + inner.height).toBeGreaterThan(innerViewport.height - 8);
  });

  test("las fichas de habitación llevan al detalle", async ({ page }) => {
    await page.goto("./habitaciones/");
    const cards = page.locator("[data-room-card]");
    await expect(cards).toHaveCount(6);
    await expect(cards.nth(0).locator("[data-room-number]")).toHaveText("01");
    await expect(cards.nth(5).locator("[data-room-number]")).toHaveText("06");
    await cards.nth(0).getByRole("link").click();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Doble uso individual");
    await expect(page.getByText("«[Precio por confirmar]»").first()).toBeVisible();
    await expect(page.getByRole("link", { name: "Reservar esta habitación" })).toHaveAttribute("href", BOOKING);
  });

  test("la FAQ se abre", async ({ page }) => {
    await page.goto("./el-hotel/");
    const question = page.getByRole("button", { name: /Cuántas habitaciones/ });
    await question.scrollIntoViewIfNeeded();
    await question.click();
    await expect(page.getByText("96 habitaciones y 2 junior suites")).toBeVisible();
  });
});

test.describe("móvil", () => {
  test.skip(({ viewport }) => Boolean(viewport && viewport.width >= 800), "solo móvil");

  test("reservar abre una hoja con fechas y huéspedes", async ({ page }) => {
    await page.goto("./");
    await expect(page.locator("[data-booking-bar]")).toBeHidden();
    const opener = page.locator("[data-mobile-reserve]");
    await expect(opener).toBeVisible();
    await opener.click();
    const sheet = page.locator("[data-booking-sheet]");
    await expect(sheet).toBeVisible();
    await expect(sheet.locator('input[type="date"]')).toHaveCount(2);
    await expect(sheet.locator("select")).toBeVisible();
    await expect(sheet.locator("[data-reserve]")).toHaveAttribute("href", BOOKING);
    await page.goto("./restaurante/");
    await page.locator("[data-mobile-reserve]").click();
    await expect(page.locator("[data-booking-sheet]")).toBeVisible();
  });

  test("no hay llamada ni WhatsApp", async ({ page }) => {
    await page.goto("./");
    await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
    await expect(page.locator('a[href*="wa.me"], a[href*="whatsapp"]')).toHaveCount(0);
    await page.goto("./contacto/");
    await expect(page.locator("#contacto")).toContainText("+34 96 533 09 00");
    await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
  });
});

test("el movimiento reducido apaga el ken burns y muestra el mural quieto", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./el-mural/");
  await expect(page.locator("html")).toHaveAttribute("data-reduced-motion", "true");
  const animation = await page.locator(".kenburns").evaluate((element) => getComputedStyle(element).animationName);
  expect(animation).toBe("none");
  await page.locator("[data-mural]").scrollIntoViewIfNeeded();
  await expect(page.locator("[data-mural-static]")).toBeVisible();
  await expect(page.locator("[data-mural-motion]")).toBeHidden();
  await expect(
    page.locator("[data-mural-static]").getByRole("heading", { name: "Gonzalvo · 1967" }),
  ).toBeVisible();
});
