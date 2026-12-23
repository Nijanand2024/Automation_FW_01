export async function Dropdown(page, locator, value){
    await page.locator(locator).selectOption(value);

}

export async function Logout(page, locator){
    await page.locator(locator).click();
}