import {test,expect} from "@playwright/test";
 test('Create a Lead  using assertions', async({page})=>{

 await page.goto("https://leaftaps.com/opentaps/control/main");
 await page.getByRole("textbox",{name:"Username"}).fill("democsr2");
 await page.getByRole("textbox",{name:"Password"}).fill("crmsfa");
 await page.getByRole("button",{name:"Login"}).click();
 await page.getByRole("link",{name:"CRM/SFA"}).click();
 await page.getByRole("link",{name:"Leads"}).click();
 await page.getByRole("link",{name:"Create Lead"}).click();
await page.locator("#createLeadForm_companyName").fill("cg");
  await page.locator("#createLeadForm_firstName").fill("bhargavi");
  await page.locator("#createLeadForm_lastName").fill("koka");

await page.selectOption('//select [@id="createLeadForm_dataSourceId"]',{label:'Direct Mail'})


await page.selectOption('//select [@id="createLeadForm_marketingCampaignId"]',{value:'DEMO_MKTG_CAMP'})
const marketingoptions =await page.locator('#createLeadForm_marketingCampaignId').allTextContents();
console.log('marketing campaign count:',marketingoptions.length);
for(const option of marketingoptions){
    console.log(option);
}
await page.selectOption('//select [@id="createLeadForm_industryEnumId"]',{index:6})
await page.selectOption('//select [@id="createLeadForm_currencyUomId"]',{value:'INR'})
await page.selectOption('//select [@id="createLeadForm_generalCountryGeoId"]',{label:'India'})
await page.selectOption('//select [@id="createLeadForm_generalStateProvinceGeoId"]',{label:'ANDHRA PRADESH'})
const stateoptions=await page.locator('#createLeadForm_generalStateProvinceGeoId').allTextContents();
console.log('state counts:',stateoptions.length);
for(const state of stateoptions){
    console.log(state);
}
await page.locator('//input[@class="smallSubmit"]').click();

    await page.waitForTimeout(3000); // For demo purpse

})