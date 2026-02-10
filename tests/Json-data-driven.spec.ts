import{test, expect} from '@playwright/test';
import loginData from '../DataFiles/JsonData.json';
// import fs from 'fs';

// const jsonPath = 'DataFiles/JsonData.json';

// const loginData: any =JSON.parse(fs.readFileSync(jsonPath,'utf-8'));

test.describe(`Test `,async()=>{
for(const {email,password,status} of loginData){
    
    test(`Test ${email} and ${password}`,async ({page})=>{
        await page.goto('https://demowebshop.tricentis.com/');
        await page.locator('a[href="/login"]').click();
        await page.locator('#Email').fill(email);
        await page.locator('#Password').fill(password);
        await page.locator("input[value='Log in']").click();

        if(status ==='valid'){
            const logout = page.locator('a[href="/logout"]')
            await expect(logout).toBeVisible({timeout : 3000});
        }
        else{
            const errorMessage = page.locator('.validation-summary-errors');
            await expect(errorMessage).toBeVisible({timeout:5000});

            await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');

        }
    })
}
});

