const {test,expect}=require("@playwright/test");

test("Upload files",async ({page})=>{

    await page.goto("https://tus.io/demo");
    const upload_btn=await page.waitForSelector("//input[@id='P4-0']");
    await upload_btn.click();
    //Upload files

    await upload_btn.setInputFiles("C:/Users/Lahari Mukkam/Downloads/text.txt");

await page.waitForTimeout(10000);



})