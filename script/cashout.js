document.getElementById('cashout-btn').addEventListener('click', function(event){
    event.preventDefault(); 

    const cashOutmoney = parseFloat(document.getElementById('cashout-amount-money').value); 
    const mainBalance = parseFloat(document.getElementById('main_balance').innerText);
    const balancePin = document.getElementById('cashout-pin').value; 

    if(balancePin !== '1234'){
        alert('Wrong PIN');
        return;
    }

    if(cashOutmoney > mainBalance){
        alert('Insufficient balance');
        return;
    }

 
    const newBalance = mainBalance - cashOutmoney;
    document.getElementById('main_balance').innerText = newBalance;
   

    alert('Cashout Successful!');
});
