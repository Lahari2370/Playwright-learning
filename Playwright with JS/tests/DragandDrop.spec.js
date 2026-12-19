const {test,expect}=require("@playwright/test");

test("Drap and Drop ",async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

const sourceElement=await page.locator("#draggable");
const targetElement=await page.locator("#droppable")

    //Approach-1
//     await sourceElement.hover();
// await page.mouse.down();
//
// await targetElement.hover();
// await page.mouse.up();

//Approach-2
    await sourceElement.dragTo(targetElement);

await page.waitForTimeout(5000);
})