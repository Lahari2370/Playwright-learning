const {test,expect}=require("@playwright/test");

test("keyborad actions",async ({page})=>{

    await page.goto("https://gotranscript.com/text-compare");

    await page.type('[name="text1"]','Welcome to Automation')

    //Keyboard Actions

    //CTRL+A-->selects the text

    await page.keyboard.press('Control+A');
    //CTRL+C-->copy the text
await page.keyboard.press('Control+C')
    //TAB--->shift to next tab
await page.keyboard.down('Tab')
    //CTRL+V--->paste the text
await page.keyboard.press('Control+V')

await page.waitForTimeout(5000);
})