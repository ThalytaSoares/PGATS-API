class AuthService {
    constructor() {
        this.users = []; // In-memory user storage
    }

    // Valida usuário e retorna um "token" simples (pode ser só o username para fins didáticos)
    async validateUser(username, password) {
        const user = this.users.find(user => user.username === username);
        if (user && user.password === password) {
            // Retorne um token fake (exemplo: username + timestamp)
            return `${username}-token-${Date.now()}`;
        }
        throw new Error('Invalid username or password');
    }

    // Cria usuário, impedindo duplicidade
    async createUser({ username, password, isFavored = false }) {
        const existingUser = this.users.find(user => user.username === username);
        if (existingUser) {
            throw new Error('User already exists');
        }
        const newUser = {
            id: this.users.length + 1,
            username,
            password,
            isFavored
        };
        this.users.push(newUser);
        return newUser;
    }

    // Busca usuário por ID (útil para transferências)
    findUserById(id) {
        return this.users.find(user => user.id === Number(id));
    }
}

module.exports = AuthService;