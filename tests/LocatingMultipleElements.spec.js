const { test ,expect } = require('@playwright/test');

test('LocatingMultipleElements', async ({page})=>{

    await page.goto('https://www.demoblaze.com/index.html');

    //locating all urls in the page
   const links= await page.$$('a');
   for (const link of links)
   {
       console.log(await link.textContent());
   }
    await page.waitForSelector("#tbodyid h4 a");
  const products= await page.$$("(//div[@id='tbodyid'])//h4//a");
   for(const product of products)
   {
       console.log(await product.textContent());
   }
})