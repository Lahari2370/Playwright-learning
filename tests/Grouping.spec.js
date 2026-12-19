import {test,expect} from "@playwright/test"
test.beforeAll("Before All",async ()=>{
    console.log("Before all...")
})
test.afterAll("After all",async ()=>{
    console.log("After all...")
})
test.beforeEach("Before Each",async ()=>{
    console.log("Before Each...")
})
test.afterEach("After Each",async ()=>{
    console.log("After Each...")
})

test.describe.only("Group 1",()=>{
    test("Test 1",async ({page})=>{
        console.log("Test 1.....")
    })
    test("Test 2",async ({page})=>{
        console.log("Test 2.....");
    })
})

test.describe("Group 2",()=>{
    test("Test 3",async ({page})=>{
        console.log("Test 3...");
    })
    test("Test 4",async ({page})=>{
        console.log("Test 4...");
    })
})
