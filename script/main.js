
document.getElementById('addMoney').style.display = 'none';
document.getElementById('cashout').style.display = 'none';
document.getElementById('sendNow').style.display = 'none';
document.getElementById('payBill').style.display = 'none';
document.getElementById('getBonus').style.display = 'none';
document.getElementById('transactionHistory').style.display = 'none';


function hideAll() {
    document.getElementById('addMoney').style.display = 'none';
    document.getElementById('cashout').style.display = 'none';
    document.getElementById('sendNow').style.display = 'none';
    document.getElementById('payBill').style.display = 'none';
    document.getElementById('getBonus').style.display = 'none';
    document.getElementById('transactionHistory').style.display = 'none';
}


let transactions = [];


function showTransactions() {
    const container = document.getElementById('transaction-list');
    container.innerHTML = '';
    if(transactions.length === 0){
        container.innerHTML = '<li>No transactions yet.</li>';
        return;
    }
    transactions.forEach(t => {
        const li = document.createElement('li');
        li.innerText = `${t.date} - ${t.type}: ৳${t.amount}`;
        container.appendChild(li);
    });
}

document.getElementById('add-money-box').addEventListener('click', function() {
    hideAll();
    document.getElementById('addMoney').style.display = 'block';
});

document.getElementById('cashout-box').addEventListener('click', function() {
    hideAll();
    document.getElementById('cashout').style.display = 'block';
});

document.getElementById('send-now-box').addEventListener('click', function() {
    hideAll();
    document.getElementById('sendNow').style.display = 'block';
});

document.getElementById('pay-bill-now').addEventListener('click', function() {
    hideAll();
    document.getElementById('payBill').style.display = 'block';
});

document.getElementById('get-bonus-box').addEventListener('click', function() {
    hideAll();
    document.getElementById('getBonus').style.display = 'block';
});

document.getElementById('transaction-box').addEventListener('click', function() {
    hideAll();
    document.getElementById('transactionHistory').style.display = 'block';
    showTransactions();
});


document.getElementById('add-btn').addEventListener('click', function() {
    const amount = Number(document.getElementById('amount').value);
    if(amount > 0){
        transactions.push({ type: 'Add Money', amount: amount, date: new Date().toLocaleString() });
        alert(`৳${amount} added successfully!`);
        showTransactions();
    } else {
        alert('Enter a valid amount.');
    }
});

document.getElementById('cashout-btn').addEventListener('click', function() {
    const amount = Number(document.getElementById('cashout-amount-money').value);
    if(amount > 0){
        transactions.push({ type: 'Cash Out', amount: amount, date: new Date().toLocaleString() });
        alert(`৳${amount} cashed out successfully!`);
        showTransactions();
    } else {
        alert('Enter a valid amount.');
    }
});


document.getElementById('send-btn').addEventListener('click', function() {
    const amount = Number(document.getElementById('send-amount').value);
    if(amount > 0){
        transactions.push({ type: 'Send Money', amount: amount, date: new Date().toLocaleString() });
        alert(`৳${amount} sent successfully!`);
        showTransactions();
    } else {
        alert('Enter a valid amount.');
    }
});

document.getElementById('pay-btn').addEventListener('click', function() {
    const amount = Number(document.getElementById('bill-amount').value);
    if(amount > 0){
        transactions.push({ type: 'Pay Bill', amount: amount, date: new Date().toLocaleString() });
        alert(`৳${amount} bill paid successfully!`);
        showTransactions();
    } else {
        alert('Enter a valid amount.');
    }
});

document.getElementById('claim-bonus').addEventListener('click', function() {
    const bonus = 50; 
    transactions.push({ type: 'Get Bonus', amount: bonus, date: new Date().toLocaleString() });
    document.getElementById('bonus-message').innerText = `Bonus ৳${bonus} added!`;
    showTransactions();
});
