const {test,expect}=require('@playwright/test');

test("handle frames",async ({page})=>
{
    await page.goto("https://ui.vision/demo/webtest/frames/");

    const AllFrames=await page.frames();
    console.log("number of frames",AllFrames);

//Approach-1
    //const frame1=await page.frame("frame[src='frame_1.html']");
    // const frame1=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1'});
    // await frame1.fill("[name='mytext1']",'Hello');

//Approach-2
   const Input= await page.frameLocator("frame[src='frame_1.html']").locator("input[name='mytext1']");
    await Input.fill('hello');



})