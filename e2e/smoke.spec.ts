import { expect, test } from "@playwright/test";

test.describe("LearnTrack routes smoke check", () => {
  test("landing page, auth, dashboard, workspace, and admin render cleanly", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /Learn with purpose/i })).toBeVisible();

    await page.goto("/login");
    await expect(page.getByRole("heading", { name: /Sign in to LearnTrack/i })).toBeVisible();

    await page.goto("/dashboard");
    await expect(page.getByRole("heading", { name: /Welcome back/i })).toBeVisible();

    await page.goto("/playlists");
    await expect(page.getByRole("heading", { name: /Playlists/i })).toBeVisible();

    await page.goto("/learn");
    await expect(page.getByText(/Study Session Timer/i)).toBeVisible();

    await page.goto("/admin");
    await expect(page.getByRole("heading", { name: /Platform Overview/i })).toBeVisible();
  });
});
