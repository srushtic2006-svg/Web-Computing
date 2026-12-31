// Lab 41: Object with Methods
const bankAccount = {
  accountHolder: "Sneha Nair",
  accountNumber: "ACC123456",
  balance: 5000,

  deposit(amount) {
    this.balance += amount;
    console.log(`Deposited ₹${amount}.`);
  },

  withdraw(amount) {
    if (amount > this.balance) {
      console.log(`Insufficient funds to withdraw ₹${amount}.`);
    } else {
      this.balance -= amount;
      console.log(`Withdrew ₹${amount}.`);
    }
  },

  displayBalance() {
    console.log(`Current Balance for ${this.accountHolder}: ₹${this.balance}`);
  }
};

bankAccount.displayBalance();
bankAccount.deposit(1500);
bankAccount.displayBalance();
bankAccount.withdraw(2000);
bankAccount.displayBalance();
bankAccount.withdraw(10000);
