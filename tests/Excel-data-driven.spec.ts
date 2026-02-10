// First Install CSV by  '   npm install xlsx  ' 
import { test, expect } from '@playwright/test';
import fs from 'fs';
import * as XLSX from 'xlsx';

// reading excel hierarchy 
// Excel file --> workbook --> sheets --> rows & column

const excelPath = 'DataFiles/Excel.xlsx';
const workbook = XLSX.readFile(excelPath);
const sheetNames = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetNames];

// convert sheet into json

const logindata : any = XLSX.utils.sheet_to_json(worksheet);
console.log(logindata);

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
