function login(){
    let l ="admin";
    let p ="admin123";
    let login = document.getElementById("login").value;
    let paro = document.getElementById("password").value;
    

    if(login == l && parol == p){
        document.getElementById("message").innerHTML = "Saytga kirishingiz mumkin";
         }
    else  {
        document.getElementById("message").innerHTML = "Login yoki Parol xato"
    }     
}