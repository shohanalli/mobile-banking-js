document.getElementById('submit-button')
    .addEventListener('click', function (e) {
        e.preventDefault();
        let number = 17067274089;
        let password = 1143
        


        let phoneNumber = document.getElementById('mobile-number').value 
        let phoneNumberInt = parseInt(phoneNumber);

        let pinNumber = document.getElementById('pin-number').value
        let pinNumberInt = parseInt(pinNumber);

        if(phoneNumberInt === number && pinNumberInt === password){
            window.location.href = "main.html"
        }
        else if(phoneNumberInt === number && pinNumberInt !== password){
            alert("Pin number did not match");
        }
        else if(phoneNumberInt !== number && pinNumberInt === password){
            alert("Phone number did not match");
        }else{
            alert('invalid')
        }
    })