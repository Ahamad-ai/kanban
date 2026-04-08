import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("board loads with 5 columns and dummy cards", async ({ page }) => {
  const columns = page.getByTestId("column-title");
  await expect(columns).toHaveCount(5);

  await expect(columns.nth(0)).toHaveText("Backlog");
  await expect(columns.nth(1)).toHaveText("To Do");
  await expect(columns.nth(2)).toHaveText("In Progress");
  await expect(columns.nth(3)).toHaveText("Review");
  await expect(columns.nth(4)).toHaveText("Done");

  const cards = page.getByTestId("card");
  await expect(cards).toHaveCount(13);
});

test("add a new card to a column", async ({ page }) => {
  const addButtons = page.getByTestId("add-card-button");
  await addButtons.first().click();

  const modal = page.getByTestId("add-card-modal");
  await expect(modal).toBeVisible();

  await page.getByTestId("card-title-input").fill("My new task");
  await page.getByTestId("card-details-input").fill("Task details here");
  await page.getByTestId("add-card-submit").click();

  await expect(page.getByText("My new task")).toBeVisible();
  const cards = page.getByTestId("card");
  await expect(cards).toHaveCount(14);
});

test("edit an existing card", async ({ page }) => {
  await page.getByText("Research competitor landscape").click();

  const modal = page.getByTestId("edit-card-modal");
  await expect(modal).toBeVisible();

  const titleInput = page.getByTestId("edit-card-title-input");
  await titleInput.clear();
  await titleInput.fill("Updated research task");
  await page.getByTestId("edit-card-submit").click();

  await expect(page.getByText("Updated research task")).toBeVisible();
  await expect(
    page.getByText("Research competitor landscape")
  ).not.toBeVisible();
});

test("delete a card", async ({ page }) => {
  const initialCards = page.getByTestId("card");
  await expect(initialCards).toHaveCount(13);

  await page.getByText("Project kickoff meeting").click();
  await page.getByTestId("delete-card-button").click();

  const confirmModal = page.getByTestId("confirm-delete-modal");
  await expect(confirmModal).toBeVisible();
  await page.getByTestId("confirm-delete-button").click();

  await expect(page.getByText("Project kickoff meeting")).not.toBeVisible();
  const remainingCards = page.getByTestId("card");
  await expect(remainingCards).toHaveCount(12);
});

test("rename a column", async ({ page }) => {
  const columnTitle = page.getByTestId("column-title").first();
  await columnTitle.click();

  const input = page.getByTestId("column-title-input");
  await expect(input).toBeVisible();
  await input.clear();
  await input.fill("Ideas");
  await input.press("Enter");

  await expect(page.getByText("Ideas")).toBeVisible();
  await expect(page.getByText("Backlog")).not.toBeVisible();
});

test("drag a card between columns", async ({ page }) => {
  const sourceCard = page.getByText("Research competitor landscape");
  const targetColumn = page
    .getByTestId("add-card-button")
    .nth(1)
    .locator("..");

  const sourceBound = await sourceCard.boundingBox();
  const targetBound = await targetColumn.boundingBox();

  if (sourceBound && targetBound) {
    await page.mouse.move(
      sourceBound.x + sourceBound.width / 2,
      sourceBound.y + sourceBound.height / 2
    );
    await page.mouse.down();
    await page.mouse.move(
      targetBound.x + targetBound.width / 2,
      targetBound.y + 10,
      { steps: 20 }
    );
    await page.mouse.up();
  }
});
