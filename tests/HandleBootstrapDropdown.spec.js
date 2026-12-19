const {test,expect}= require('@playwright/test');

test("bootstrap dropdown",async ({page})=>{

    await page.goto("file:///C:/Users/Lahari%20Mukkam/Downloads/jsfiddle-nyc5p0eL-0/index-jsfiddle-nyc5p0eL-0.html");

    //Assertion-1
    await expect(page).toHaveURL("file:///C:/Users/Lahari%20Mukkam/Downloads/jsfiddle-nyc5p0eL-0/index-jsfiddle-nyc5p0eL-0.html");
    //Click on the dropdown
    await page.locator(".multiselect").click();
    //select the elements in the dropdown
    const elements=await page.locator("ul li label input");
    await expect(elements).toHaveCount(15);

    //using array
    const element=await page.$$("ul li label input");
    expect(element.length).toBe(15);

    //extract all elements and select the element
  const options=await page.$$("ul li label");
  for(let option of options) {
      const text = await option.textContent();
      console.log("values are :", text);
      if (text.includes("jQuery") || text.includes("Bootstrap")) {
          await option.click();
          break;
      }
  }



    await page.waitForTimeout(5000);
});