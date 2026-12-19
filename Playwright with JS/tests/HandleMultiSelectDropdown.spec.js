const {test,expect}=require('@playwright/test');

test("MultiSelectdropdown",async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    //to select multiple options from dropdown
    await page.selectOption("#colors",['Red','Blue','Green'])

//check number of options from the dropdown
    const option=await page.locator("#colors option");
    await expect(option).toHaveCount(7);

    //check number of options from the dropdown using the javascript-$$
    const options=await page.$$("#colors option");
    //console.log("number of options:"+options.length);
   expect(options.length).toBe(7);
    await page.waitForTimeout(5000);

    //to check the presence of the value
    const content=await page.locator("#colors").textContent();
    expect(content.includes('Blue')).toBeTruthy();
    expect(content.includes('Black')).toBeFalsy();
    //




})