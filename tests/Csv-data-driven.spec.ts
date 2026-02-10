// First Install CSV by  '   npm install csv-parse  ' 
import { test, expect } from '@playwright/test';
import fs from 'fs';
import { parse } from 'csv-parse/sync';

const csvPath = 'DataFiles/CsvData.csv';
const fileContent = fs.readFileSync(csvPath, 'utf-8');
/*
    interface LoginData {
    email: string;
    password: string;
    status: string;
}
    const logindata = parse(fileContent, { columns: true }) as LoginData[];
*/

const logindata = parse(fileContent, { columns: true, skip_empty_lines: true }) as any[];

test.describe('Login Tests', () => {
  for (const data of logindata) {
    test(`Test ${data.email} and ${data.password}`, async ({ page }) => {
      await page.goto('https://demowebshop.tricentis.com/');
      await page.locator('a[href="/login"]').click();
      await page.locator('#Email').fill(data.email);
      await page.locator('#Password').fill(data.password);
      await page.locator("input[value='Log in']").click();

      if (data.status === 'valid') {
        const logout = page.locator('a[href="/logout"]');
        await expect(logout).toBeVisible({ timeout: 3000 });
      } else {
        const errorMessage = page.locator('.validation-summary-errors');
        await expect(errorMessage).toBeVisible({ timeout: 5000 });
        await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
      }
    });
  }
});
