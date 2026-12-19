const {test,expect} =require("@playwright/test");

test("HomePage Screenshot",async ({page})=>{
    await page.goto("https://www.demoblaze.com/index.html");
    await page.screenshot({path:"tests/Screenshots/"+Date.now()+"HomePage.png"});
})
test.only("Full Page",async ({page})=>{
    await page.goto("https://www.demoblaze.com/index.html");
    await page.screenshot({path:"tests/Screenshots/"+Date.now()+"FullPage.png",
        fullPage:true})
})
test("Element screenshot",async({page})=>{
    await page.goto("https://www.demoblaze.com/index.html");
    await page.locator("(//div[@class='col-lg-4 col-md-6 mb-4'])[1]").screenshot({path:"tests/Screenshots/"+Date.now()+"ElementPage.png"})

})