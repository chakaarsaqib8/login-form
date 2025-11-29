let lastAlertType = ""; // track the type of alert

function showAlert(title, message, type = "info"){
    document.querySelector("#alertTitle").innerText = title;
    document.querySelector("#alertMessage").innerText = message;
    document.querySelector("#alertOverlay").style.display = "flex";
    lastAlertType = type; // save the type ("success", "error", etc.)
}

function closeAlert(){
    document.querySelector("#alertOverlay").style.display = "none";

    if(lastAlertType === "success"){
        document.querySelector("form").reset();
        lastAlertType = ""; // reset tracker
    }
}

function validateForm(){
    const username = document.getElementById("name").value.trim();
    const password = document.getElementById("Password").value;
    
    if(username === ""){
        showAlert("Username Missing" , "Please Enter Your Username.", "error");
        return false;
    }

    const letterCheck = /[A-Za-z]/;
    const symbolCheck = /[^A-Za-z0-9]/;
    if(password.length < 8 || !letterCheck.test(password) || !symbolCheck.test(password)){
        showAlert("Weak Password","Password must have 8 characters, a letter, and a symbol.", "error");
        return false;
    }

    // Login successful alert
    showAlert("Login Successful","You have logged in successfully.", "success");
    
    return false;
}
