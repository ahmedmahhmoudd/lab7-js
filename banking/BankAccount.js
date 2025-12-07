class BankAccount {
  #accountNumber;
  #balance;
  #accountType;
  #transactionHistory;

  constructor(accountNumber, initialBalance, accountType) {
    this.#accountNumber = accountNumber;
    this.#balance = initialBalance;
    this.#accountType = accountType;
    this.#transactionHistory = [];

    this.#recordTransaction("Initial Deposit", initialBalance);
  }

  deposit(amount) {
    if (amount <= 0) {
      console.error("Deposit amount must be positive.");
      return;
    }
    this.#balance += amount;
    this.#recordTransaction("Deposit", amount);
  }

  withdraw(amount) {
    if (amount <= 0) {
      console.error("Withdrawal amount must be positive.");
      return;
    }
    if (amount > this.#balance) {
      console.error("Insufficient funds.");
      return;
    }
    this.#balance -= amount;
    this.#recordTransaction("Withdrawal", amount);
  }

  getBalance() {
    return this.#balance;
  }

  getTransactionHistory() {
    return this.#transactionHistory;
  }

  transferFunds(amount, targetAccount) {
    if (!(targetAccount instanceof BankAccount)) {
      console.error("Invalid target account.");
      return;
    }
    if (amount <= 0) {
      console.error("Transfer amount must be positive.");
      return;
    }
    if (amount > this.#balance) {
      console.error("Insufficient funds for transfer.");
      return;
    }

    this.#balance -= amount;
    targetAccount.#balance += amount;

    this.#recordTransaction("Transfer Sent", amount);
    targetAccount.#recordTransaction("Transfer Received", amount);
  }

  applyInterest(rate) {
    if (this.#accountType !== "savings") {
      console.error("Interest only applies to savings accounts.");
      return;
    }
    if (rate <= 0) {
      console.error("Interest rate must be positive.");
      return;
    }

    const interest = this.#balance * (rate / 100);
    this.#balance += interest;

    this.#recordTransaction("Interest Applied", interest);
  }

  getAccountSummary() {
    return this.#generateAccountSummary();
  }

  // PRIVATE METHODS
  #recordTransaction(type, amount) {
    this.#transactionHistory.push({
      type,
      amount,
      date: new Date().toLocaleString(),
    });
  }

  #generateAccountSummary() {
    return `
Account Number: ${this.#accountNumber}
Account Type:   ${this.#accountType}
Balance:        ${this.#balance}
    `;
  }
}

export default BankAccount;
