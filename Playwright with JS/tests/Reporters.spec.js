const {test,expect}=require("@playwright/test");

test("Default reporters 1",async ({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await expect(page).toHaveTitle("OrangeHRM");
})
test("Default reporters 2",async ({page})=>{

    await page.goto("https://www.demoblaze.com/index.html");
    await expect(page).toHaveTitle("STORE");
})
test("Default reporters 3",async ({page})=>{

    await page.goto("https://orangehrm.com/");
    await expect(page).toHaveTitle("OrangeHRM: All in One HR Software for Businesses | OrangeHRM");
})