class AuthController {
    constructor(authService) {
        this.authService = authService;
    }

    async loginUser(req, res) {
        try {
            const { username, password } = req.body;
            // Regra 1: login e senha devem ser informados
            if (!username || !password) {
                return res.status(400).json({ message: 'Username and password are required.' });
            }
            // Validação retorna token ou lança erro
            const token = await this.authService.validateUser(username, password);
            res.status(200).json({ token });
        } catch (error) {
            res.status(401).json({ message: error.message });
        }
    }

    async registerUser(req, res) {
        try {
            const { username, password, isFavored = false } = req.body;
            // Regra 1: login e senha devem ser informados
            if (!username || !password) {
                return res.status(400).json({ message: 'Username and password are required.' });
            }
            // Regra 2: não deve ser possível registrar usuários duplicados (tratado no service)
            const newUser = await this.authService.createUser({ username, password, isFavored });
            res.status(201).json(newUser);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
}
module.exports = AuthController;