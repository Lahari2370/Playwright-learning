const {test,expect}=require("@playwright/test");

test("Multiple Files Upload",async ({page})=>{

    await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php")
    await page.locator("#filesToUpload").setInputFiles([
        "C:/Users/Lahari Mukkam/Downloads/text.txt",
        "C:/Users/Lahari Mukkam/Downloads/text1.txt"
    ]);

    await page.waitForTimeout(5000);

    //verify the files
    await expect(page.locator("(//li[normalize-space()='text.txt'])[1]")).toHaveText("text.txt");
    await expect(page.locator("(//li[normalize-space()='text1.txt'])[1]")).toHaveText("text1.txt");

await page.waitForTimeout(5000);

await page.locator("#filesToUpload").setInputFiles([]);
await expect(page.locator("//li[normalize-space()='No Files Selected']")).toHaveText("No Files Selected");
await page.waitForTimeout(5000);


})