class UserController {
    constructor(userService) {
        this.userService = userService;
    }

    async getUser(req, res) {
        try {
            const userId = req.params.id;
            const user = await this.userService.findUser(userId);
            if (user) {
                res.status(200).json(user);
            } else {
                res.status(404).json({ message: 'User not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Server error', error });
        }
    }

    async getAllUsers(req, res) {
        try {
            const users = await this.userService.listUsers();
            res.status(200).json(users);
        } catch (error) {
            res.status(500).json({ message: 'Server error', error });
        }
    }
}

module.exports = UserController;