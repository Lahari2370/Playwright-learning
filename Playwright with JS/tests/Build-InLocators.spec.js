const { test, expect} = require('@playwright/test')

test("Build-InLocators" ,  async ({page})=>
{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

   //page.getALtText--->to locate an element usually image ,by its text alternatives
    const image=await page.getByAltText("company-branding");
    await expect(image).toBeVisible();
   //page.getByPlaceholder-->to locate an input by its placeholder
    await page.getByPlaceholder("Username").fill('Admin');
    await page.getByPlaceholder("password").fill("admin123");
    //clicking on login button
    await page.getByRole('button',{type:'submit'}).click();

    //
    const name=await page.locator("//p[@class='oxd-userdropdown-name']").textContent();
    await expect(page.getByText(name)).toBeVisible();
})