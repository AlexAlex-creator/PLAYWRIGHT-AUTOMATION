import { test } from '@playwright/test';

test.describe('Test Group', () => {
    //create beforeEach to navigate thi url "https://the-internet-5chk.onrender.com/"
     test.beforeEach(async ({ page }) => {
    await page.goto('https://the-internet-5chk.onrender.com/');
  });


  test('Check(): checks the radio button and check boxes if they have not been checked yet', async ({ page }) => {
  

     //let checkBoxLink = page.locator("text='Checkboxes'")
     let checkBoxLink = page.getByText("Checkboxes")
     await checkBoxLink.click();
     
     await page.waitForTimeout(300);

     let checkBox1 = page.locator("//input[@id='box1']");
      await page.waitForTimeout(300);

     await checkBox1.check();
     await page.waitForTimeout(300);
      
    });


  test('Uncheck(): unchecks the radio button and check boxes if they have not been checked yet', async ({ page }) => {
     let checkBoxLink = page.getByText("Checkboxes")
     await checkBoxLink.click();

     let checkBox1 = page.locator("//input[@id='box2']");
      await page.waitForTimeout(300);

       await checkBox1.uncheck();
     await page.waitForTimeout(300);
      
 });



  test('SelectOption(): used dropdawn boxes with select tagname', async ({ page }) => {

       let checkBoxLink = page.getByText("Dropdown")
       await checkBoxLink.click();

         await page.waitForTimeout(300);

         let simplDropdown = page.locator("//select[@id='dropdown']");
         await page.waitForTimeout(300);

        // await simplDropdown.selectOption("1")// selected by value

       // await simplDropdown.selectOption({label: "Option 1"}); select by text

       await simplDropdown.selectOption({index: 1}); //slect by index

        await page.waitForTimeout(300);
         

        
  
  });
});