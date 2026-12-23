import Login_Data from "../Test_Data/Login.json"
import { basePage } from "./BasePage";
// Here we are accessing the methods of basePage class
export class LoginPage extends basePage{
    // Encapsulation:
    // Locators are stored in variables
    // here we used Encapsulation JS concept
  // Like how means: we can keep locators as private by using #
    // Private locators: we cannot access these outside the class
    // We hide the internal locators using private properties (#).
    // We expose the login functionality through a public method (login()).
    //The test interacts with the method instead of directly accessing the locators.
    #userNameTextbox;
    #passwordTextbox;
    #loginButton;
    constructor(page){
        super(page) // it calls the parent class constructor and pass the page objec to it.
        //this.page=page;
        this.#userNameTextbox= page.locator('//input[@id="user-name"]');
        this.#passwordTextbox= page.locator('//input[@id="password"]');
        this.#loginButton= page.locator('//input[@id="login-button"]');
    }
    // Actions
    async LoginUser() {
    await this.#userNameTextbox.fill(Login_Data[0].username);
    await this.#passwordTextbox.fill(Login_Data[0].password);
    await this.#loginButton.click();
}
}



   


