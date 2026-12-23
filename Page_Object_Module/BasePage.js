import path from "node:path";
import Login_Data from "../Test_Data/Login.json"

// Inheritence :
// Here basePage is the parent class
export class basePage{
    constructor(page){
        this.page=page;
    }
        async navigate(url){
            await this.page.goto(url);
        }
        async getPageTitle(){
             return await this.page.title();
        }
        async takescreenshot(){
            await this.page.screenshot({path:'screenshot.png'})
        }
    
}