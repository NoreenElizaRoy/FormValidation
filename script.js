
const form=document.getElementById("registrationForm");
form.addEventListener("submit",function(e){
    e.preventDefault();
    const firstName=document.getElementById("firstName").value;
    const password=document.getElementById("password").value;
    const confirmPassword=document.getElementById("confirmpassword").value;
    const phoneNumber=document.getElementById("phonenumber").value;
    if(firstName==="")
        {
            alert("First name is required");
            return;
        }  
    if(firstName[0]!==firstName[0].toUpperCase())
        {
            alert("First letter should be capital letter.");
            return;
        }    
    if(password.length<6)
        {
            alert("Password must contain at least 6 characters");
            return;
        }
    if(password!==confirmPassword)
        {
            alert("Password do not match");
            return;
        }        
    if(phoneNumber.length<10)
        {
            alert("Phone Number should be 10 digits!")
        }    
    alert("Registration Sucesful!");
})
