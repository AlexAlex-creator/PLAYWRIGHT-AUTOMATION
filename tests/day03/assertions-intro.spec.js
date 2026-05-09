
import { expect, test } from '@playwright/test';

test.describe("Test Group", () => {

    test.beforeEach(async ({ page }) => {

     await page.goto('https://the-internet-5chk.onrender.com/');
});

  test("Verify checkbox are checked", async ({ page }) => {

    await page.getByText("Checkboxes").click();
    let  firstCheckBox = page.locator("input#box1");
     let  secondCheckBox = page.locator("input#box2");

     await firstCheckBox.check();
     await secondCheckBox.check();

     await expect (firstCheckBox).toBeChecked();
      await expect (secondCheckBox).toBeChecked();
     
     

  });

  test("Verify checkbox are unchecked", async ({ page }) => {
  });

  test("Verify text of the element", async ({ page }) => {
  });
});
