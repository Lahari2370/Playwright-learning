const {test,expect}=require("@playwright/test")

test("Home page products",async ({page})=>{

    //Login
await page.goto("https://www.demoblaze.com/index.html");
await page.locator("#login2").click();
await page.locator("#loginusername").fill("pavanol");
await page.locator("#loginpassword").fill("test@123");
await page.locator("button[onclick='logIn()']").click();

    //Home page
    await page.waitForTimeout(3000);
    const products=await page.$$(".hrefch");
    expect(products.length).toBe(9);

    //logout
await page.locator("#logout2").click();
})

test("Add product to the cart",async ({page})=>{

    //login
    await page.goto("https://www.demoblaze.com/index.html");
    await page.locator("#login2").click();
    await page.locator("#loginusername").fill("pavanol");
    await page.locator("#loginpassword").fill("test@123");
    await page.locator("button[onclick='logIn()']").click();
    //Add product to cart
await page.locator("//a[normalize-space()='Samsung galaxy s6']").click();
await page.locator(".btn.btn-success.btn-lg").click();

page.on("dialog",async dialog=>{
    expect(dialog.type()).toContain("alert");
    expect(dialog.message()).toContain("")

    await expect(dialog.accept());

})
    //logout

    await page.locator("#logout2").click();

})