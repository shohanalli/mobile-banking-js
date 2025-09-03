// reusable code is here
// this function get parsintValue in input
function getValuNumber (idName){
    let inputValueNumber = parseInt(document.getElementById(idName).value);
    return inputValueNumber;
    //function to get innerText
};
function getInnerText (idName){
    let innerTextInt = parseInt(document.getElementById(idName).innerText)
    return innerTextInt;
};
//set inner text
function setInnerText (value){
  let availableBalanceSet = document.getElementById("main-balance");
  availableBalanceSet.innerText = value;
  return availableBalanceSet;
};

// function for toggler
function toggleButton (toggleId){
    let toggleElements = document.getElementsByClassName("toggleElement");

    for(let toggleElement of toggleElements){
        toggleElement.style.display = "none";
    }

    document.getElementById(toggleId).style.display = "block";

};
//function for active
function activeToggle (activeId){
    let toggleButtonActives = document.getElementsByClassName("toggle-button-active");
    for(let toggleButtonActive of toggleButtonActives ){
        toggleButtonActive.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
        toggleButtonActive.classList.add("border-gray-300");


        }
    document.getElementById(activeId).classList.add("border-[#0874f2]", "bg-[#0874f20d]");
    document.getElementById(activeId).classList.remove("border-gray-300");

};


// transaction page dynamic system
let transactionItems = [];
let myPin = 1111;
let accNumber = 1706727408;

// js fore add money
document.getElementById('add-money-button')
    .addEventListener('click', function(e){
        e.preventDefault();
        let accountNumber = getValuNumber("account-number");
        let addAmount = getValuNumber("add-amount");
        let pinNumber = getValuNumber("pin-number");
        let mainBalance = getInnerText ("main-balance");

        if(addAmount <=0){
            alert("Invalid amount");
        }
        if(accountNumber !== accNumber){
            alert("Invalid account Number");
            return;
        }
       if(pinNumber !== myPin){
        alert("Invalid Pin number");
        return;
       }
        let newAvailableBalance = addAmount + mainBalance;
        setInnerText (newAvailableBalance);

       let transactionData = {
        tittle : "Add Money",
        time : new Date().toLocaleTimeString()
       }
       transactionItems.push(transactionData);

        document.getElementById("add-money-form").reset();
    });

 
    // js for cash out form
    document.getElementById("withdrow-button").addEventListener("click", function(e){
    e.preventDefault();
    let agentNumber =  getValuNumber("agent-number");
    let withdrowAmount =  getValuNumber("withdrow-amount");
    let cashOutPinNumber =  getValuNumber("cash-out-pin-number");
    let mainBalance = getInnerText ("main-balance");

    if(agentNumber !== accNumber){
        alert("Invalid agent number");
        return;
    }
 if(cashOutPinNumber !== myPin){
    alert("Pin did not Match");
    return;
 }
  if(withdrowAmount > mainBalance){
        alert("Insufficient balance");
        return;
    }
    let finalBalence = mainBalance - withdrowAmount;
    setInnerText (finalBalence);

       let transactionData = {
        tittle : "Withdrow Money",
        time : new Date().toLocaleTimeString()
       }
       transactionItems.push(transactionData);



   document.getElementById("cash-out-form").reset();

});
    // js for transfer money form
    document.getElementById("transfer-button").addEventListener("click", function(e){
    e.preventDefault();
       let transactionData = {
        tittle : "transfer Money",
        time : new Date().toLocaleTimeString()
       }
       transactionItems.push(transactionData);

   document.getElementById("transfer-money-form").reset();

});
    // js for Get Bonus form
    document.getElementById("get-Bonus-button").addEventListener("click", function(e){
    e.preventDefault();
       let transactionData = {
        tittle : "Get Bonus",
        time : new Date().toLocaleTimeString()
       }
       transactionItems.push(transactionData);

   document.getElementById("get-Bonus-form").reset();

});

// pay bill form
document.getElementById("pay-bill-button").addEventListener("click", function(e){
    e.preventDefault();

    let transactionData = {
        tittle : "Pay Bill",
        time  : new Date().toLocaleTimeString()
    };

    transactionItems.push(transactionData);

    document.getElementById("pay-bill-form").reset();

});

// toggle syestem for javascript
document.getElementById("add-money-form-button")
.addEventListener("click", function() {
   toggleButton ("add-money-form-parent");
   activeToggle ("add-money-form-button")// activeToggle system 
})
document.getElementById("cash-out-form-button")
.addEventListener("click", function() {
   toggleButton ("cash-out-form-parent");
   activeToggle ("cash-out-form-button")// activeToggle system 
})//cash-out-form-button
document.getElementById("transfer-money-button")
.addEventListener("click", function() {
    toggleButton ("transfer-money-form-parent");
   activeToggle ("transfer-money-button")// activeToggle system 
})//transfer-money-button
document.getElementById("bonus-button")
.addEventListener("click", function() {
    toggleButton ("get-Bonus-form-parent");
   activeToggle ("bonus-button")// activeToggle system 
})//bonus-button
document.getElementById("pay-bill-button")
.addEventListener("click", function() {
    toggleButton ("pay-bill-form-parent");
   activeToggle ("pay-bill-button")// activeToggle system 
})//pay-bill-button

// transaction-button
document.getElementById("transaction-button")
.addEventListener("click", function() {
   toggleButton ("transaction-parent");
   activeToggle ("transaction-button")// activeToggle system 
// transiation notification system
let transactionContainer = document.getElementById("transaction-container");
transactionContainer.innerText = "";
for (const transactionItem of transactionItems){
    let createTransactionDiv = document.createElement("div");
createTransactionDiv.innerHTML = `
        <div class="bg-white p-3 mt-2 flex justify-between items-center">
            <div class="flex gap-3">
                <div class="bg-[#F4F5F7] p-3 rounded-full">
                    <img src="img/purse1.png" alt="">
                </div>
                <div>
                    <h1 class="font-bold">${transactionItem.tittle}</h1>
                    <p>${transactionItem.time}</p>
                </div>
            </div>
            <i class="fa-solid fa-ellipsis-vertical"></i>
        </div>
`
transactionContainer.appendChild(createTransactionDiv);

};

});//transaction-button






















    // back first page
    document.getElementById("log-out").addEventListener("click", function (){
        window.location.href = "index.html";
    });