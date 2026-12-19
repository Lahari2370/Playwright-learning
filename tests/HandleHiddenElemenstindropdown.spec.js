const {test,expect}=require("@playwright/test")

test("InputBox",async ({page})=> {


    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.locator("//input[@placeholder='Username']").fill("Admin");
    await page.locator("//input[@placeholder='Password']").fill("admin123");
    await page.locator("//button[normalize-space()='Login']").click();
    await page.waitForTimeout(3000);
    await page.locator("//span[@class='oxd-text oxd-text--span oxd-main-menu-item--name'][normalize-space()='PIM']").click();

await page.waitForTimeout(2000);
await page.locator("//body/div[@id='app']/div[@class='oxd-layout orangehrm-upgrade-layout']/div[@class='oxd-layout-container']/div[@class='oxd-layout-context']/div[@class='orangehrm-background-container']/div[@class='oxd-table-filter']/div[@class='oxd-table-filter-area']/form[@class='oxd-form']/div[@class='oxd-form-row']/div[@class='oxd-grid-4 orangehrm-full-width-grid']/div[6]/div[1]/div[2]/div[1]/div[1]").click();

    //waiting for option
    await page.waitForTimeout(3000);

    const options=await page.$$("//div[@role='option']//span");
    for(let option of options)
    {
        const values=await option.textContent();
        console.log("values are:",values);
        if(values.includes("QA Engineer"))
        {
            await option.click();
            break;
        }
    }
    await page.waitForTimeout(3000);
});