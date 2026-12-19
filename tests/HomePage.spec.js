const {test ,expect} = require('@playwright/test')

test('Home Page' , async ({page})=>{
await page.goto("https://www.demoblaze.com/index.html");

const pageurl=page.url();
console.log("pageurl is",pageurl);

const pagetitle=await page.title();
console.log("pagetitle is ",pagetitle);

await expect(page).toHaveTitle('STORE');

await expect(page).toHaveURL('https://www.demoblaze.com/index.html');

await page.close();

})