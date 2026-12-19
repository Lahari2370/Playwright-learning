const {test,expect}=require('@playwright/test');

test('Alert dialog',async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

  page.on('dialog',async dialog=> {

      //handle the dialog window
      expect(dialog.type()).toContain('alert');
      expect(dialog.message()).toContain('I am an alert box!');
      await dialog.accept();//close the alert using the ok button
  })
        await page.locator('#alertBtn').click();
        await page.waitForTimeout(5000);




});