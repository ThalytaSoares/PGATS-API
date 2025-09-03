class TransferService {
    constructor(userService, transferModel) {
        this.userService = userService; // Precisa ser passado na instância
        this.transferModel = transferModel; // Precisa ser passado na instância
    }

    // Regra 3: Só permite transferência >= 5000 para favorecidos
    executeTransfer(fromUserId, toUserId, amount) {
        const sender = this.userService.findUserById(fromUserId);
        const receiver = this.userService.findUserById(toUserId);

        if (!sender || !receiver) {
            throw new Error('Both users must exist');
        }
        if (amount <= 0) {
            throw new Error('Amount must be greater than zero');
        }
        if (!receiver.isFavored && amount >= 5000) {
            throw new Error('Transfer above R$ 5.000,00 only allowed to favored recipients');
        }

        const transfer = {
            id: (this.transferModel.getAllTransfers().length + 1),
            fromUserId,
            toUserId,
            amount,
            date: new Date()
        };
        return this.transferModel.createTransfer(transfer);
    }

    getTransfers() {
        return this.transferModel.getAllTransfers();
    }
}

module.exports = TransferService;