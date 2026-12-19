import { test, expect } from '@playwright/test';
    test('Verify the website title', async({page})=>
{

    await page.goto("https://example.com");
    await expect(page).toHaveTitle('Example Domain');
});

