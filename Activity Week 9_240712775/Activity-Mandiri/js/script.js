function fn_ValForm() {
    var sMsg = "";
    
    var emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

    if (document.getElementById("name").value == "") {
        sMsg += "\n* Anda belum mengisikan nama";
    }

    var emailValue = document.getElementById("email").value;
    if (emailValue == "") {
        sMsg += "\n* Anda belum mengisikan email";
    } else if (!emailPattern.test(emailValue)) { 
        sMsg += "\n* Format email yang Anda masukkan tidak valid";
    }

    if (document.getElementById("message").value == "") {
        sMsg += "\n* Anda belum mengisikan pesan";
    }

    if (sMsg != "") {
        alert("Peringatan: \n" + sMsg);
        return false;
    } else {
        return true;
    }
}