import {test,expect} from "@playwright/test";

test("Login the page and create a event",async ({page})=>{

    let url = "https://eventhub.rahulshettyacademy.com/login";

    let emailId = "vengadeshw45@gmail.com";

    let password = "Hello@123";

    const title = "Playwright Event";
    const describe = "You will Learn end to end testing";
    const Category = "Workshop";
    const City = "Bengaluru";
    const Venue = "MG Road";
    const eventDate = "2026-12-15T09:00";
    const Price ="499";
    const Seat ="500";
    const Imageurl = "www.mgroad.com";


    await page.goto(url);

    await page.getByPlaceholder("you@email.com").fill(emailId);

    await page.getByPlaceholder("••••••").fill(password);

    await page.getByRole('button',{name:'Sign In'}).click();

    await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/");

    await page.locator("#nav-events").click();

    await page.getByRole('button',{name:'Add New Event'}).click();

    await expect(page.locator("//h2[text()='+ New Event']")).toBeVisible();

    await page.getByPlaceholder("Event title").fill(title);

    await page.getByPlaceholder("Describe the event…").fill(describe);

    await page.locator("#category").selectOption(Category);

    await page.getByPlaceholder("e.g. Bangalore").fill(City);

    await page.getByPlaceholder("Venue name & address").fill(Venue);

    await page.getByRole('textbox', { name: 'Event Date & Time*' }).fill(eventDate);

    await page.getByPlaceholder("0.00").fill(Price);

    await page.getByPlaceholder("e.g. 500").fill(Seat);

    await page.getByPlaceholder("https://…").fill(Imageurl);

    await page.getByRole("button",{name:'+ Add Event'}).click();
})