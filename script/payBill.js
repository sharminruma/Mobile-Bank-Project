
const payBillBtn = document.querySelector('#payBill #add-btn');
const accountNumberInput = document.querySelector('#payBill #account-number');
const amountInput = document.querySelector('#payBill #amount');
const pinInput = document.querySelector('#payBill #pin');
const mainBalance = document.getElementById('main_balance');

payBillBtn.addEventListener('click', function (e) {
    e.preventDefault(); 

    const accountNumber = accountNumberInput.value.trim();
    const amount = parseFloat(amountInput.value.trim());
    const pin = pinInput.value.trim();


    if (!accountNumber || !amount || !pin) {
        alert('All fields are required!');
        return;
    }

    if (pin !== '1234') {
        alert('Incorrect PIN!');
        return;
    }

    const currentBalance = parseFloat(mainBalance.innerText);
    if (amount > currentBalance) {
        alert('Insufficient Balance!');
        return;
    }

    const newBalance = currentBalance - amount;
    mainBalance.innerText = newBalance.toFixed(2);

    alert(`Payment of $${amount.toFixed(2)} successful!`);

    accountNumberInput.value = '';
    amountInput.value = '';
    pinInput.value = '';
});
