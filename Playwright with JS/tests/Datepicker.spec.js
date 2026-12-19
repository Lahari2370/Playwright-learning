const {test,expect}=require ("@playwright/test");


test("Date picker",async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    //Selecting the date-Approach-1
    //await page.locator("#datepicker").fill("07/15/2027");

    //Selecting the date -Approach-1
    const year=2021;
    const month="July";
    const date=15;

    await page.locator("#datepicker").click();
    while(true)
    {
     const currentYear=await page.locator("//span[@class='ui-datepicker-year']").textContent();
     const currentMonth=await page.locator("//span[@class='ui-datepicker-month']").textContent();
     if(currentYear == year && currentMonth == month)
     {
         break;
     }
     //await page.locator("a[title='Next']").click();-->for future year
        await page.locator("//a[@title='Prev']").click();
    }

    //select date using looping-approach-1
//const dates=await page.$$(".ui-state-default");
    // for(const dt of dates) {
    //     if (await dt.textContent() == date) {
    //
    //
    //         await dt.click();
    //         break;
    //     }
    // }
    //select date without using looping-Approach-2
await page.locator(`//a[@class='ui-state-default'][text()='${date}']`).click()

    await page.waitForTimeout(5000);






})