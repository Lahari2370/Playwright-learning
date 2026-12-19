const {test,expect}=require ('@playwright/test')

//only annotation
test.only("Test1",async({page})=>{
    console.log("only method...")
})
//skip annotation
test.skip("Test2",async({page})=>{
    console.log("Skip method...")
})
//skip with condition

test("Test2",async({page,browserName})=>{
    await page.goto("https://www.demoblaze.com/index.html");
    if(browserName==="chromium")
    {
        test.skip();
    }

    console.log("Skip method with condition...");
})

//Fixme

test("Test2",async({page})=>{
    test.fixme();
    console.log("fixme method...")
})

//Fails

test("Test2",async({page})=>{
    test.fail();
    console.log("fail method...")
    expect(1).toBe(2);
})

//Fail with condition

test("Test2",async({page,browserName})=>{
    await page.goto("https://www.demoblaze.com/index.html");
    if(browserName==="chromium")
    {
        test.fail();
    }

    console.log("fail method with condition...");
})

//slow
test("Test2",async({page})=>{
    test.slow();
    await page.goto("https://www.demoblaze.com/index.html");
    console.log("slow method...");
})