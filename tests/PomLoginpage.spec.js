const {test,expect}=require("@playwright/test");
const { Loginpage } = require('../pages/Loginpage');
const { Homepage } = require('../pages/Homepage');
const { Cartpage } = require('../pages/Cartpage');
test("Pom Loginpage",async ({page})=> {

    //Loginpage
    const Login = new Loginpage(page);
    await Login.gotoLoginpage();
    await Login.login("pavanol", "test@123")
    await page.waitForTimeout(5000);


//Homepage

    const home = new Homepage(page);
    await home.AddProductToCart("Sony vaio i5");
    await page.waitForTimeout(5000);
    await home.GoToCart();

//Cartpage
    const Cart = new Cartpage(page);
    await page.waitForTimeout(5000);
    const status = await Cart.CheckProduct("Sony vaio i5");
   expect(status).toBe(true);
})
