const {test,expect}=require("@playwright/test");

test("pagination table",async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    const table=await page.locator("//div[@id='HTML8']");
    //number of columns

    const columns=await table.locator('thead tr th');
    console.log("Number of columns,",await columns.count());
    expect(await columns.count()).toBe(4);

    //number of rows
    const rows=await table.locator("tbody tr");
    console.log("number of rows",await rows.count());
    expect(await rows.count()).toBe(5);


    //select 1 product from table

    // const matchedRow=rows.filter({
    //     //has: page.locator('td'),
    //     hasText:'Smartphone'

    //
    // })
    await page.waitForTimeout(5000);
    await product(rows,page,'Laptop');
    await product(rows,page,'Smartwatch');
    await product(rows,page,'Wireless Earbuds');
//print the table values

    for(let i=0;i<await rows.count();i++)
    {
        const row=rows.nth(i);
        const tds=row.locator('td');

        for(let j=0;j<await tds.count()-1;j++)
        {
          console.log(await tds.nth(j).textContent())

        }
    }

    //read data from entire table
const pages=await page.locator('.pagination li a');
    console.log("number of pages",await pages.count());

    for(let p=0;p<await pages.count();p++)
    {
        if(p>0)
        {
            await pages.nth(p).click();
        }
        for(let c=0;c<await rows.count();c++) {
            const row = rows.nth(c);
            const tds = row.locator('td');

            for (let d = 0; d < await tds.count() - 1; d++) {
                console.log(await tds.nth(d).textContent())

            }
        }
        await page.waitForTimeout(5000);
    }

})

//select multiple products
async function product(rows,page,name)
{
    const matchedrows1= rows.filter({
        has: page.locator('td'),
        hasText: name

    })
    await matchedrows1.locator('input').check();
}


