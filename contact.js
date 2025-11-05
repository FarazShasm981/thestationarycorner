// CONTACT FORM DATABASE FUNCTION

if (window.location.pathname.includes("contactform.html")) {
  function saveintoDB() {
    var f_name = document.getElementById("fname").value;
    var l_name = document.getElementById("lname").value;
    var u_mail = document.getElementById("umail").value;
    var u_number = document.getElementById("unumber").value;
    var u_msg = document.getElementById("msg").value;

    // var app = firebase.initializeApp(firebaseConfig);
    // var dataBase = firebase.database();
    var conDetails = {
      firstName: f_name,
      lastName: l_name,
      userEmail: u_mail,
      userNumber: u_number,
      userMsg: u_msg,
    };
    firebase.database().ref("userDetails").push(conDetails);
  }
  f_name.value = "";
  l_name.value = "";
  u_mail.value = "";
  u_number.value = "";
  u_msg.value = "";
}
// CONTACT FORM DATABASE FUNCTION
