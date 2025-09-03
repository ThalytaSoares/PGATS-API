class UserModel {
    constructor() {
        this.users = [];
    }

    createUser(userData) {
        const user = { id: this.users.length + 1, ...userData };
        this.users.push(user);
        return user;
    }

    findUserById(userId) {
        return this.users.find(user => user.id === userId);
    }

    findUserByEmail(email) {
        return this.users.find(user => user.email === email);
    }

    getAllUsers() {
        return this.users;
    }
}

module.exports = UserModel;