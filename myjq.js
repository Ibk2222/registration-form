 function validateLogin(){
      let username = $("#username").val().trim();
      let password = $("#password").val().trim();
       if(!username.match(/^[a-z]{4,50}$/)){
        alert("Incorrect");
      } else if(!password.match(/^[0-9]{6,50}$/i)){
        alert("Enter a valid password");}
      else{alert("login sucessful");}}
    