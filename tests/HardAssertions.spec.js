const { test,expect}=require("@Playwright/test");

test("HardAssertions-test",async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    //1) expect(page).toHaveURL()--->page has URL
    await expect(page).toHaveURL("https://testautomationpractice.blogspot.com/");

    //2) expect(page).toHaveTitle()--->page has Title
    await expect(page).toHaveTitle("Automation Testing Practice");

    //3)expect(page).tobeVisible()-->element is visible
    const ElementVisible=await page.locator(".wikipedia-icon");
    await expect(ElementVisible).toBeVisible();

    //4)expect(locator).tobeEnabled()-->control is enabled
    const inputText=await page.locator(".wikipedia-search-input");
    await expect(inputText).toBeEnabled();

    //5)expect(locator).tobechecked()-->Radio is checked
    const radiobutton=await page.locator("//input[@id='male']");
    await radiobutton.click();
    await expect(radiobutton).toBeChecked();
    //5)expect(locator).tobechecked()-->checkbox is checked
    const checkbox=await page.locator("#sunday");
    await checkbox.click();
    await expect(checkbox).toBeChecked();
    //6)expect(locator).toHaveAttribute()-->element has attribute
    const attribute=page.locator("#female");
    await expect(attribute).toHaveAttribute('type','radio');

    //7)expect(locator).toHaveText()-->element matches text
    const Fulltext=page.locator("//a[normalize-space()='Online Trainings']");
    await expect(Fulltext).toHaveText("Online Trainings");

    //8)expect(locator).toContanText()-->element matches text
    const partialText=page.locator("//a[normalize-space()='Online Trainings']");
    await expect(partialText).toContainText('Trainings');

    //9)expect(locator).toHaveValue(value)-->input has a value
    const value=await page.locator("#field1");
    await expect(value).toHaveValue('Hello World!')

    //10)expect(locator).toHaveCount()--->list if elements has given length
    await page.locator("#comboBox").click();
    const count=page.locator("#dropdown .option");
    console.log("Total items:", await count.count());
    await expect(count).toHaveCount(100);
})