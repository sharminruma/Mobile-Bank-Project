document.getElementById('login-btn').addEventListener('click', function(event){
    event.preventDefault();
    const accountNumber=document.getElementById('account-number').value;
    const Pin = document.getElementById('pin').value;
 console.log('Account Number:', accountNumber, 'Pin:', Pin);

 if(accountNumber.length === 11){

    if(Pin ==='1234'){
        window.location.href = "./main.html";
    }
    else{
        alert('Invalid pin');
    }
      
 } else{
    alert('Enter valid account nmbr and pin ')
 }
  
})