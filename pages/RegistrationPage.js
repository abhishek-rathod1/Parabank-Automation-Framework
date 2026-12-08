class RegistrationPage {
    constructor(page) {
        this.page = page;

        // Personal Information
        this.firstName = page.locator('[id="customer.firstName"]');
        this.lastName = page.locator('#customer\\.lastName');

        // Address Information
        this.address = page.locator('#customer\\.address\\.street');
        this.city = page.locator('#customer\\.address\\.city');
        this.state = page.locator('#customer\\.address\\.state');
        this.zipCode = page.locator('#customer\\.address\\.zipCode');

        // Contact Information
        this.phone = page.locator('#customer\\.phoneNumber');
        this.ssn = page.locator('#customer\\.ssn');

        // Login Information
        this.username = page.locator('#customer\\.username');
        this.password = page.locator('#customer\\.password');
        this.confirmPassword = page.locator('#repeatedPassword');

        this.registerBtn = page.locator('input[value="Register"]');
    }

    async register(user) {
        await this.firstName.fill(user.firstName);
        await this.lastName.fill(user.lastName);
        await this.address.fill(user.address);
        await this.city.fill(user.city);
        await this.state.fill(user.state);
        await this.zipCode.fill(user.zipCode);
        await this.phone.fill(user.phone);
        await this.ssn.fill(user.ssn);
        await this.username.fill(user.username);
        await this.password.fill(user.password);
        await this.confirmPassword.fill(user.password);

        await this.registerBtn.click();
    }
}

module.exports = RegistrationPage;