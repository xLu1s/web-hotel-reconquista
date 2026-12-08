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

  test("las fichas de habitación llevan al detalle", async ({ page }) => {
    await page.goto("./");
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
    await page.goto("./");
    const question = page.getByRole("button", { name: /Cuántas habitaciones/ });
    await question.scrollIntoViewIfNeeded();
    await question.click();
    await expect(page.getByText("96 habitaciones y 2 junior suites")).toBeVisible();
  });
});

test.describe("móvil", () => {
  test.skip(({ viewport }) => Boolean(viewport && viewport.width >= 800), "solo móvil");

  test("el botón fijo de reserva sustituye a la barra", async ({ page }) => {
    await page.goto("./");
    const mobile = page.locator("[data-mobile-reserve]");
    await expect(mobile).toBeVisible();
    await expect(mobile).toHaveAttribute("href", BOOKING);
    await expect(page.locator("[data-booking-bar]")).toBeHidden();
  });

  test("no hay llamada ni WhatsApp", async ({ page }) => {
    await page.goto("./");
    await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
    await expect(page.locator('a[href*="wa.me"], a[href*="whatsapp"]')).toHaveCount(0);
    await expect(page.locator("#contacto")).toContainText("+34 96 533 09 00");
  });
});

test("el movimiento reducido apaga el ken burns y muestra el mural quieto", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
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
