const {test,expect}=require("@playwright/test");

test("handle nestedframes",async ({page})=>{

    await page.goto("https://ui.vision/demo/webtest/frames/");
    const frame5 = await page.frame({
        url: "https://ui.vision/demo/webtest/frames/frame_3"
    });

    //Handle inner frame
    const childframe=await frame5.childFrames();
   await childframe[0].locator("//div[@id='i6']//div[@class='AB7Lab Id5V1']").check();
await page.waitForTimeout(5000);


})