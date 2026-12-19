const {test,expect}=require("@playwright/test");

test("Mouse right click",async ({page})=>{

    await page.goto("https://demoqa.com/buttons");

    const button=await page.locator("//button[@id='rightClickBtn']");

    //To right click
    await button.click({button:"right"});
const text=await page.locator("#rightClickMessage");
console.log("content is",await text.textContent());

await page.waitForTimeout(5000);

})