function generateUser() {
    const uniqueId = Date.now();

    return {
        firstName: "Test",
        lastName: "User",
        address: "Test Street",
        city: "Pune",
        state: "Maharashtra",
        zipCode: "411001",
        phone: "9876543210",
        ssn: `${uniqueId}`,
        username: `user${uniqueId}`,
        password: "Password@123"
    };
}

module.exports = { generateUser };