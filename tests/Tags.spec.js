const {test,expect}=require("@playwright/test")

test("Test1@sanity",async ({page})=>{
    console.log("Test 1...")
})
test("Test2@reg",async ({page})=>{
    console.log("Test 2...")
})
test("Test3@sanity",async ({page})=>{
    console.log("Test 3...")
})
test("Test4@reg",async ({page})=>{
    console.log("Test 4...")
})
test("Test5@sanity@reg",async ({page})=>{
    console.log("Test 5...")
})