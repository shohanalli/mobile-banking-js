document.getElementById('add-money-button')
    .addEventListener('click', function(e){
        e.preventDefault();

        let selectBank = document.getElementById("select-bank").value;
        let accountNumber = document.getElementById("account-number").value
        let addAmount = parseInt(document.getElementById("add-amount").value)
        let pinNumber = document.getElementById("pin-number").value
        let mainBalance = parseInt(document.getElementById("main-balance").innerText)
        let newAvailableBalance = addAmount + mainBalance
        document.getElementById("main-balance").innerText = newAvailableBalance;





        document.getElementById("add-money-form").reset();
    });