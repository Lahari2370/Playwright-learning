const {test,expect}=require('@playwright/test');
test("Single dropdown",async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    //multiple ways to select the dropdown
   // await page.locator("#country").selectOption({label:'India'})//using label keyword
    //await page.locator("#country").selectOption('India')//passing value directly
    //  await page.locator("#country").selectOption({value:'uk'});//using value
    // await page.locator("#country").selectOption({index:1})//using index
    await page.selectOption("#country",'India');//by page directly
//Assertions
    //check number of options--->Approach-1
    const options=await page.locator("#country option");
    await expect(options).toHaveCount(10);
//--->Approach-2
    const size=await page.$$("#country option")
   //console.log("Number of options:"+size.length);
   expect(size.length).toBe(10);
//check the presence of the option in the dropdown---Approach-1
    const content=await page.locator("#country").textContent();
    expect(content.includes('India')).toBeTruthy();
    await page.waitForTimeout(5000);
    //--Approach-2--using for loop
    // const Dropoptions=await page.$$("#country option");
    // let status=false;
    // for(const downoption of Dropoptions)
    //
    // {
    //     //console.log(await downoption.textContent());
    //     let value=await downoption.textContent();
    //     if(value.includes('France')) {
    //         status = true;
    //         break;
    //     }
    // }
   //expect(status).toBeTruthy();
//selecting the option from the dropdown using the for loop
    const Dropoptions=await page.$$("#country option");
    for(const downoption of Dropoptions)

    {
        //console.log(await downoption.textContent());
        let value=await downoption.textContent();
        if(value.includes('France')) {
           await page.selectOption("#country",value)
            break;
        }
    }
    await page.waitForTimeout(5000);
})