

class LoginPage{
    constructor(page){
        this.page = page;

        this.username = page.locator('//input[@name="username"]');
        this.password = page.locator('//input[@name="password"]');
        this.loginBtn = page.locator('input[value="Log In"]');
    }

    async login(user, pass){
        await this.username.fill(user);
        await this.password.fill(pass);
        await this.loginBtn.click();
    }

}

module.exports = LoginPage;