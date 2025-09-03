class TransferModel {
    constructor() {
        this.transfers = [];
    }

    createTransfer(transfer) {
        this.transfers.push(transfer);
        return transfer;
    }

    getTransferById(id) {
        return this.transfers.find(transfer => transfer.id === id);
    }

    getAllTransfers() {
        return this.transfers;
    }
}

module.exports = TransferModel;