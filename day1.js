
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('./loginpage');
const { HomePage } = require('./homepage');

test('Logout Test', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    await loginPage.gotoLoginPage();
    await loginPage.login('testuser', 'password123');

    // Perform logout
    await homePage.logout();

    // Validation (after logout)
    await expect(page).toHaveURL(/login/);
});


function reverseString(str) {
  if (str === "") return "";
  return reverseString(str.substr(1)) + str[0];
}

console.log(reverseString("hello")); // "olleh"