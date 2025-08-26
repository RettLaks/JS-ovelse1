document.getElementById("sjekk").addEventListener("click", function() {
    let riktigUserName = "simenHeien";
    let riktigPassWord = "simenHeien";

    let userName = document.getElementById("un");
    let passWord = document.getElementById("pw");

    if (userName.value==riktigUserName && passWord.value==riktigPassWord){
        alert("Login vellykket")
    } else {
        alert("Brukernavn og/eller passord er feil")
        userName.value = ""
        passWord.value = ""
    }
})

document.getElementById("sjekk2").addEventListener("click", function() {
    let tall1 = parseFloat(document.getElementById("tall1").value);
    let tall2 = parseFloat(document.getElementById("tall2").value);
    let tall3 = parseFloat(document.getElementById("tall3").value);

    alert((tall1+tall2+tall3)/3)

})

document.getElementById("sjekk3").addEventListener("click", function() {
    let celsius = parseFloat(document.getElementById("celsius").value);

    alert(`${celsius} celsius blir til ${celsius*1.8+32} fahrenheit`)
})
document.getElementById("sjekk4").addEventListener("click", function() {
    let fahrenheit = parseFloat(document.getElementById("fahrenheit").value);

    alert(`${fahrenheit} fahrenheit blir til ${(fahrenheit-32)/1.8} celsius`)
})

document.getElementById("sjekk5").addEventListener("click", function() {
    let tall = parseFloat(document.getElementById("number").value);
    let fin = 0
    while (tall>0) {
        fin+=tall
        tall--
    }
    alert(fin)
})

document.getElementById("sjekk6").addEventListener("click", function() {
    let score = parseInt(document.getElementById("score").value);
    if (score<=30) {
        alert("Du fikk karakter 1")
    } else if (score<=45) {
        alert("Du fikk karakter 2")
    } else if (score<=60) {
        alert("Du fikk karakter 3")
    } else if (score<=75) {
        alert("Du fikk karakter 4")
    } else if (score<=90) {
        alert("Du fikk karakter 5")
    } else if (score<=100) {
        alert("Du fikk karakter 6")
    }
})