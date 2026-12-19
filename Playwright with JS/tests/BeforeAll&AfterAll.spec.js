const {test,expect}=require("@playwright/test");
let page;
test.beforeAll(async ({browser})=>{
   page=await browser.newPage();
    //login test
    await page.goto("https://www.demoblaze.com/index.html")
    await page.locator("#login2").click();
    await page.locator("").fill("");
    await page.locator("").fill("");
    await page.locator("").click();
})

test.afterAll(async()=>{
    //logout
    await page.locator("").click();
})

test("Home page",async ()=>{

    const products=await page.$$("");
    expect(products.length).toBe(9);
})

test("Add product to the cart",async ()=>{

    await page.locator("").click();
    await page.locator("").click();
    page.on("dialog", async dialog=>{
        expect(dialog.type()).toContain("");
        expect(dialog.message()).toContain("");
       await expect(dialog.accept());

    })


})
