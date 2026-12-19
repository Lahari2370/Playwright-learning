const {test,expect}=require("@playwright/test");

test("handle Checkboxes",async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    //single check box
    await page.locator("//input[@id='sunday']").check();
    await expect(await page.locator("//input[@id='sunday']")).toBeChecked();
     expect(await page.locator("//input[@id='sunday']").isChecked()).toBeTruthy();

     expect(await page.locator("//input[@id='monday']").isChecked()).toBeFalsy();

    await page.waitForTimeout(5000);

    //multiple checkboxes
    const checkboxelocators=["//input[@id='monday']",
    "//input[@id='wednesday']",
    "//input[@id='friday']"]
//select checkboxes
    for(const checkbox of checkboxelocators)
    {
        await page.locator(checkbox).check();
    }
    await page.waitForTimeout(5000);
    //unselect checkboxes
    for(const checkbox of checkboxelocators)
    {
        if(await page.locator(checkbox).isChecked()) {
            await page.locator(checkbox).check();
        }
    }
})