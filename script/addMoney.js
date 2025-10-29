document.getElementById('add-btn').addEventListener('click', function(event) {
  event.preventDefault();

  const amountv = document.getElementById('amount').value;
  const convertAmount = parseFloat(amountv);
  
  const mainBalance = document.getElementById('main_balance').innerText;
  const convertBalance = parseFloat(mainBalance);

  const pin = document.getElementById('pin').value;

  if (pin === '1234') {
    const sum = convertAmount + convertBalance;
    document.getElementById('main_balance').innerText = sum;
   
  } else {
    alert('Wrong information');
  }
});
