let myPin = 1111;
let accNumber = 1706727408;

// js fore add money

document.getElementById('add-money-button')
    .addEventListener('click', function(e){
        e.preventDefault();

        let selectBank = document.getElementById("select-bank").value;
        let accountNumber = parseInt(document.getElementById("account-number").value);
        let addAmount = parseInt(document.getElementById("add-amount").value);
        let pinNumber = parseInt(document.getElementById("pin-number").value);
        let mainBalance = parseInt(document.getElementById("main-balance").innerText);

        if(accountNumber !== accNumber){
            alert("Invalid account Number");
            return;
        }
       if(pinNumber !== myPin){
        alert("Invalid Pin number");
        return;
       }

        let newAvailableBalance = addAmount + mainBalance;

        document.getElementById("main-balance").innerText = newAvailableBalance;

        document.getElementById("add-money-form").reset();
    });


    // js for cash out form
    document.getElementById("withdrow-button").addEventListener("click", function(e){
    e.preventDefault();
    let agentNumber = parseInt(document.getElementById("agent-number").value);
    let withdrowAmount = parseInt(document.getElementById("withdrow-amount").value);
    let cashOutPinNumber = parseInt(document.getElementById("cash-out-pin-number").value);
    let mainBalance = parseInt(document.getElementById("main-balance").innerText)

    if(agentNumber !== accNumber){
        alert("Invalid agent number");
        return;
    }
 if(cashOutPinNumber !== myPin){
    alert("Pin did not Match");
    return;
 }

    let finalBalence = mainBalance - withdrowAmount;
    document.getElementById("main-balance").innerText = finalBalence;

   document.getElementById("cash-out-form").reset();

});




    // back first page
    document.getElementById("log-out").addEventListener("click", function (){
        window.location.href = "index.html";
    });