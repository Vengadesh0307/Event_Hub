import {test,expect} from "@playwright/test";

test("Login the page and create a event",async ({page})=>{

    await page.goto("https://eventhub.rahulshettyacademy.com/login");

    await page.getByPlaceholder("you@email.com").fill("vengadeshw45@gmail.com");

    await page.getByPlaceholder("••••••").fill("Hello@123");

    await page.getByRole('button',{name:'Sign In'}).click();

    await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/");
})