const {test,expect}=require("@playwright/test");

test("confirm dialog ",async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    //handle the dialog
    page.on('dialog', async dialog=> {

        expect(dialog.type()).toContain('confirm');
        expect(dialog.message()).toContain('Press a button!');
        await dialog.accept() //close the confirm dialog using the ok button
    })
    await page.locator('#confirmBtn').click();
        await expect(page.locator('//p[@id="demo"]')).toHaveText('You pressed OK!');


await page.waitForTimeout(5000);






})