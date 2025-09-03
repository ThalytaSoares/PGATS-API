class UserService {
    constructor() {
        this.users = []; // In-memory storage for users
    }

    findUser(username) {
        return this.users.find(user => user.username === username);
    }

    findUserById(id) {
        return this.users.find(user => user.id === Number(id));
    }

    listUsers() {
        return this.users;
    }

    addUser(user) {
        this.users.push(user);
    }
}

module.exports = UserService;