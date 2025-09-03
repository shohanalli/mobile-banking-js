document.getElementById("add-money-form-button")
.addEventListener("click", function(){
    document.getElementById("add-money-form-parent").style.display = "block";
    document.getElementById("cash-out-form-parent").style.display = "none";

})
document.getElementById("cash-out-form-button")
.addEventListener("click", function(){
    document.getElementById("cash-out-form-parent").style.display = "block";
    document.getElementById("add-money-form-parent").style.display = "none";

})

