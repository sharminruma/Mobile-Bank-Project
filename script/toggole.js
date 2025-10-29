
document.getElementById('addMoney').style.display = 'none';
document.getElementById('cashout').style.display = 'none';
document.getElementById('sendNow').style.display = 'none';
document.getElementById('payBill').style.display = 'none';
document.getElementById('getBonus').style.display = 'none';
document.getElementById('transactionHistory').style.display = 'none';

document.getElementById('add-money-box').addEventListener('click', function () {
  document.getElementById('addMoney').style.display = 'block';
  document.getElementById('cashout').style.display = 'none';
  document.getElementById('sendNow').style.display = 'none';
  document.getElementById('payBill').style.display = 'none';
  document.getElementById('getBonus').style.display = 'none';
  document.getElementById('transactionHistory').style.display = 'none';
});


document.getElementById('cashout-box').addEventListener('click', function () {
  document.getElementById('addMoney').style.display = 'none';
  document.getElementById('cashout').style.display = 'block';
  document.getElementById('sendNow').style.display = 'none';
  document.getElementById('payBill').style.display = 'none';
  document.getElementById('getBonus').style.display = 'none';
  document.getElementById('transactionHistory').style.display = 'none';
});

document.getElementById('send-now-box').addEventListener('click', function () {
  document.getElementById('addMoney').style.display = 'none';
  document.getElementById('cashout').style.display = 'none';
  document.getElementById('sendNow').style.display = 'block';
  document.getElementById('payBill').style.display = 'none';
  document.getElementById('getBonus').style.display = 'none';
  document.getElementById('transactionHistory').style.display = 'none';
});

document.getElementById('pay-bill-now').addEventListener('click', function () {
  document.getElementById('addMoney').style.display = 'none';
  document.getElementById('cashout').style.display = 'none';
  document.getElementById('sendNow').style.display = 'none';
  document.getElementById('payBill').style.display = 'block';
  document.getElementById('getBonus').style.display = 'none';
  document.getElementById('transactionHistory').style.display = 'none';
});

document.getElementById('get-bonus-box').addEventListener('click', function () {
  document.getElementById('addMoney').style.display = 'none';
  document.getElementById('cashout').style.display = 'none';
  document.getElementById('sendNow').style.display = 'none';
  document.getElementById('payBill').style.display = 'none';
  document.getElementById('getBonus').style.display = 'block';
  document.getElementById('transactionHistory').style.display = 'none';
});


document.getElementById('transaction-box').addEventListener('click', function () {
  document.getElementById('addMoney').style.display = 'none';
  document.getElementById('cashout').style.display = 'none';
  document.getElementById('sendNow').style.display = 'none';
  document.getElementById('payBill').style.display = 'none';
  document.getElementById('getBonus').style.display = 'none';
  document.getElementById('transactionHistory').style.display = 'block';
});
