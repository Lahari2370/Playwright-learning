const {test,expect}=require("@playwright/test");

test("handle prompt", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

   await  page.on('dialog',async dialog=> {

       expect(dialog.type()).toContain('prompt');
       expect(dialog.message()).toContain('Please enter your name:');
       expect(dialog.defaultValue()).toContain('Harry Potter');
       await dialog.accept("john")
   })
       await page.locator('#promptBtn').click();
     await expect(page.locator("//p[@id='demo']")).toHaveText("Hello john! How are you today?");

       await page.waitForTimeout(5000);




})