import { test, expect} from "@playwright/test"
import Login_Data from "../Test_Data/Login.json"
import { LoginPage } from "../Page_Object_Module/UserLoginPage";
import { Dropdown, Logout } from "../Generic_Util_Folder/UtilFile";
 let page;
 let context;
//=========================================================================//
test.beforeAll("Login Module", async({browser})=>{
    context= await browser.newContext();
    page=await browser.newPage();
    //await page.goto(Login_Data[0].URL);
    // created the object for LoginPage class
    const Login01= new LoginPage(page);
    // resused basePage class method- navigate(url)
    await Login01.navigate(Login_Data[0].URL)
    // called a LoginUser() method using object from the class- LoginPage
    await Login01.LoginUser();
    // reused basePage class method- getPageTitle()
    const title= await Login01.getPageTitle();
    console.log(title);

    //await obj.LoginUser();
});

//=============================================================================//
test('Sort the prducts', async()=>{
    await page.locator('//select[@class="product_sort_container"]').click();
    await Dropdown(page, '//select[@class="product_sort_container"]', 'za');

})


//============================================================================//
test.afterAll('Logout', async()=>{
    await page.locator('//button[@id="react-burger-menu-btn"]').click();
    await Logout(page, '//a[text()="Logout"]');
})    
