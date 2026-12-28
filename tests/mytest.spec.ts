//playwright is module where test and expect are built in functions of playwright.
//test functions are used to create test cases.
//expect functions are used for assertions or to add validations to the test.
import {test,expect} from "@playwright/test";

// test("title",()=>{ //syntax for writing test function
//     //step 1
//     //step 2
//     //step 3
// })

//Fixture - a global variable types - page,browser,request...

test("verify page title", async ({page})=>{
    await page.goto("https://playwright.dev/");
    let title:string=await page.title();
    console.log("Title:",title);
    await expect(page).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright");
});

test("verify page url",async ({page})=>{
  await page.goto("https://web.whatsapp.com/login/");
  let url:string=await page.url();
  console.log("URL:",url);
  // '/'- before and after can have any text like % (Like operator) in0 sql
  // No double quotes are used here and not needed when '/' is used
  await expect(page).toHaveURL(/whatsapp/); 
});