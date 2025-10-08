class User {
    constructor(firstName, lastName, email, password) {
        this.firstName = firstName,
            this.lastName = lastName,
            this.email = email,
            this.password = password
    }
}


var userData = JSON.parse(localStorage.getItem("userData")) || []

function userSignUp(event) {
    event.preventDefault()
    var firstName = document.getElementById("firstName")
    var lastName = document.getElementById("lastName")
    var email = document.getElementById("email")
    var password = document.getElementById("password")

    const user = new User(firstName.value, lastName.value, email.value, password.value)
    userData.push(user)
    localStorage.setItem("userData", JSON.stringify(userData))

    firstName.value = ""
    lastName.value = ""
    email.value = ""
    password.value = ""
    alert("You are Register")


}
function userLogin(event) {
    event.preventDefault()
    var loginEmail = document.getElementById("loginEmail")
    var loginPassword = document.getElementById("loginPassword")
    let findUser = false
    for (var i = 0; i < userData.length; i++) {

        if (loginEmail.value === userData[i].email && loginPassword.value === userData[i].password) {
            findUser = true
            break
        }
    }
    if (findUser === true) {

        alert(`Welcome Back ${userData[0].firstName}`)
    } else {
        alert("Please sign up")
    }
    loginEmail.value = ""
    loginPassword.value = ""

}