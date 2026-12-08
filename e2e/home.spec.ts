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

  test("la cabecera nace sobre el héroe y se solidifica al bajar", async ({ page }) => {
    await page.goto("./");
    const header = page.locator("[data-site-header]");
    const hero = page.locator(".page-hero");
    await expect(header).toHaveAttribute("data-state", "overlay");
    const overlap = await page.evaluate(() => {
      const bar = document.querySelector("[data-site-header]");
      const photo = document.querySelector(".page-hero");
      if (!bar || !photo) return null;
      const barBox = bar.getBoundingClientRect();
      const photoBox = photo.getBoundingClientRect();
      const background = getComputedStyle(bar).backgroundColor;
      return {
        barTop: barBox.top,
        photoTop: photoBox.top,
        covers: photoBox.top <= barBox.top && photoBox.bottom > barBox.bottom,
        background,
      };
    });
    if (!overlap) throw new Error("sin cabecera o héroe");
    expect(overlap.barTop).toBeLessThanOrEqual(1);
    expect(overlap.photoTop).toBeLessThanOrEqual(1);
    expect(overlap.covers).toBe(true);
    expect(overlap.background.replace(/\s/g, "")).toMatch(/rgba?\(0,0,0,0\)|transparent/);
    await page.evaluate(() => {
      const photo = document.querySelector(".page-hero");
      window.scrollTo({ top: (photo?.getBoundingClientRect().height ?? 800) + 8, behavior: "instant" });
    });
    await expect(header).toHaveAttribute("data-state", "solid");
    const solid = await header.evaluate((element) => getComputedStyle(element).backgroundColor);
    expect(solid.replace(/\s/g, "")).toMatch(/rgba?\(35,33,31,/);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await expect(header).toHaveAttribute("data-state", "overlay");
    await expect(hero).toBeVisible();
    await page.goto("./el-hotel/");
    await expect(page.locator("[data-site-header]")).toHaveAttribute("data-state", "overlay");
    await page.goto("./habitaciones/doble-uso-individual/");
    await expect(page.locator("[data-site-header]")).toHaveAttribute("data-state", "solid");
  });

  test("la cabecera no transiciona si se reduce el movimiento", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("./");
    const header = page.locator("[data-site-header]");
    const duration = await header.evaluate((element) => getComputedStyle(element).transitionDuration);
    expect(duration.split(",").every((part) => part.trim() === "0s")).toBe(true);
    await page.evaluate(() => window.scrollTo(0, 2000));
    await expect(header).toHaveAttribute("data-state", "solid");
  });

  test("la barra de reserva enlaza el motor del hotel", async ({ page }) => {
    await page.goto("./");
    const link = page.locator("[data-booking-bar] [data-reserve]");
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", BOOKING);
    await expect(page.locator("[data-booking-fields]")).toBeVisible();
    await expect(page.locator("[data-mobile-reserve]")).toBeHidden();
  });

  test("la barra flota centrada y sigue fija al hacer scroll", async ({ page }) => {
    await page.goto("./");
    const bar = page.locator("[data-booking-bar]");
    await expect(bar).toBeVisible();
    const before = await bar.boundingBox();
    const viewport = page.viewportSize();
    if (!before || !viewport) throw new Error("sin caja de la barra");
    const gap = viewport.height - (before.y + before.height);
    expect(gap).toBeGreaterThan(12);
    expect(gap).toBeLessThan(48);
    expect(before.x).toBeGreaterThan(16);
    expect(before.width).toBeLessThanOrEqual(1000);
    expect(before.width).toBeLessThan(viewport.width - 32);
    const radius = await bar.evaluate((element) => parseFloat(getComputedStyle(element).borderRadius));
    expect(radius).toBeGreaterThan(16);
    await expect(bar.locator('input[type="date"]').first()).toHaveAttribute("lang", "es");
    await page.evaluate(() => window.scrollTo(0, 1400));
    const after = await bar.boundingBox();
    if (!after) throw new Error("la barra desapareció");
    expect(Math.abs(after.y - before.y)).toBeLessThan(2);
    await page.goto("./el-hotel/");
    await page.evaluate(() => window.scrollTo(0, 900));
    await expect(page.locator("[data-booking-bar]")).toBeVisible();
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
    const answer = page.getByText("96 habitaciones y 2 junior suites");
    await expect(async () => {
      if ((await question.getAttribute("data-state")) !== "open") await question.click();
      await expect(answer).toBeVisible();
    }).toPass();
  });
});

test.describe("móvil", () => {
  test.skip(({ viewport }) => Boolean(viewport && viewport.width >= 800), "solo móvil");

  test("el menú se abre sobre el héroe transparente", async ({ page }) => {
    await page.goto("./");
    const header = page.locator("[data-site-header]");
    await expect(header).toHaveAttribute("data-state", "overlay");
    await page.getByText("Menú", { exact: true }).click();
    const restaurant = header.getByRole("link", { name: "Restaurante", exact: true });
    await expect(restaurant).toBeVisible();
    await page.evaluate(() => {
      const photo = document.querySelector(".page-hero");
      window.scrollTo({ top: (photo?.getBoundingClientRect().height ?? 800) + 8, behavior: "instant" });
    });
    await expect(header).toHaveAttribute("data-state", "solid");
    await expect(restaurant).toBeVisible();
  });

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
    await expect(sheet.locator('input[type="date"]').first()).toHaveAttribute("lang", "es");
    const openerBox = await opener.boundingBox();
    const viewport = page.viewportSize();
    if (!openerBox || !viewport) throw new Error("sin caja del botón");
    expect(openerBox.width).toBeLessThan(viewport.width - 32);
    expect(viewport.height - (openerBox.y + openerBox.height)).toBeGreaterThan(8);
    const pillRadius = await opener.evaluate((element) => parseFloat(getComputedStyle(element).borderRadius));
    expect(pillRadius).toBeGreaterThan(16);
    const sheetRadius = await sheet.evaluate((element) => parseFloat(getComputedStyle(element).borderTopLeftRadius));
    expect(sheetRadius).toBeGreaterThan(16);
    const sheetBox = await sheet.boundingBox();
    if (!sheetBox) throw new Error("sin caja de la hoja");
    expect(sheetBox.width).toBeLessThan(viewport.width - 12);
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
