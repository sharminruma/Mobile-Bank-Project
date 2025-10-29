document.addEventListener('DOMContentLoaded', function () {
  const sendBtn = document.getElementById('send-btn');
  const accountInput = document.getElementById('send-account-number');
  const amountInput = document.getElementById('send-amount');
  const pinInput = document.getElementById('send-pin');
  const mainBalanceElement = document.getElementById('main_balance');

  sendBtn.addEventListener('click', function () {
    const accountNumber = accountInput.value.trim();
    const amount = parseFloat(amountInput.value.trim());
    const pin = pinInput.value.trim();

    if (!accountNumber || !amount || !pin) {
      alert('Please fill in all fields.');
      return;
    }

    if (accountNumber.length < 6) {
      alert(' Account number must be at least 6 digits.');
      return;
    }

    if (amount <= 0) {
      alert(' Enter a valid amount.');
      return;
    }

    if (pin.length < 4) {
      alert('Pin must be at least 4 digits.');
      return;
    }

    const currentBalance = parseFloat(mainBalanceElement.innerText);

    if (amount > currentBalance) {
      alert(' Insufficient balance.');
      return;
    }

    const newBalance = currentBalance - amount;
    mainBalanceElement.innerText = newBalance.toFixed(2); 

    alert(`Money Transfer Successful!\nAccount: ${accountNumber}\nAmount: ${amount} ৳\nRemaining Balance: ${newBalance.toFixed(2)} ৳`);

    accountInput.value = '';
    amountInput.value = '';
    pinInput.value = '';
  });
});

