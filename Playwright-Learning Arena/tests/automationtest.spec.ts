import { test, expect } from '@playwright/test';

test("testing the automation application",async ({page})=> {
    await page.goto("https://arena.nforceone.ai/login");
    await page.getByRole('button', {name: 'Login'}).click();
    await page.getByPlaceholder('Email Address').fill('admin@a.com');
    await page.getByPlaceholder('Password').fill('Pass1234');
    await page.getByRole('button', {name: 'Login'}).click();
    await page.getByRole('link', { name: 'Announcements' }).click();
    await page.getByPlaceholder('e.g. Season registrations open').fill('Cricket QA Tournament...');
    await page.getByPlaceholder('What should everyone know?').fill('Arena Cup is now open for registration.');
    await page.getByRole('button',{name:'Platform Admin'}).click();
    await page.getByRole('button',{name:'Tournament Organizer'}).click();
    await page.getByRole('button',{name:'Umpire'}).click();
    await page.getByRole('button',{name:'Publish announcement'}).click();
    await page.getByRole('button',{name:'Publish',exact: true}).click();
    await page.waitForTimeout(3000);
    await page.getByRole('link',{name:'Notifications'}).click();

    await expect(page.getByText('Cricket QA Tournament...',{exact:true})).toBeVisible();
    await page.getByRole('article', { name: 'Cricket QA Tournament..., unread' }).getByRole('button',{name:'Mark as read'}).click();
    await page.locator('xpath=//span[normalize-space()=\'Users & Roles\']').click();
    await page.waitForTimeout(3000);
    await page.locator("//button[normalize-space()=\'Role requests\']").click();
    const table = page.locator("(//div[@class='_body_1rs33_133'])[1]");

    await expect(table).toBeVisible();

    await expect(table.getByText("Loading…")).toBeHidden();

    const rows = table.locator("tr");
    await expect(rows.nth(1)).toBeVisible();

    const names = await rows.locator("td:first-child").allInnerTexts();

    console.log("Names:", names.slice(1));

});