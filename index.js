const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P",
    "Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j",
    "k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", 
    "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",
    ")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"];
const passwordLength = 16
let password1El = document.getElementById("password-one")
let password2El = document.getElementById("password-two")

function generateRandomPasswords() {
    let password1 = ""
    let password2 = ""
    for (let i = 0; i < passwordLength; i++) {
        let index1 = Math.floor(Math.random() * characters.length)
        let index2 = Math.floor(Math.random() * characters.length)
        password1 += characters[index1]
        password2 += characters[index2]
    }
    password1El.textContent = password1
    password2El.textContent = password2
}

function copyPassword1() {
    const p1 = password1El.textContent
    navigator.clipboard.writeText(p1).then(function() {
        alert("Copied!")
    }).catch(function(err) {
        console.error("Error copying text: ", err)
        alert("Failed to copy text.")
    })
}

function copyPassword2() {
    const p2 = password2El.textContent
    navigator.clipboard.writeText(p2).then(function() {
        alert("Copied!")
    }).catch(function(err) {
        console.eror("Error copying text: ", err)
        alert("Failed to copy text.")
    })
}