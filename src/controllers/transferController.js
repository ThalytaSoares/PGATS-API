class TransferController {
    constructor(transferService) {
        this.transferService = transferService;
    }

    async transferValue(req, res) {
        try {
            const { fromUserId, toUserId, amount } = req.body;
            const result = await this.transferService.executeTransfer(fromUserId, toUserId, amount);
            res.status(200).json(result);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
}

module.exports = TransferController;