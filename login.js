
function showLogin() {

    document.getElementById("signupForm").style.display = "none";

    document.getElementById("loginForm").style.display = "block";
}




function showSignup() {

    document.getElementById("signupForm").style.display = "block";

    document.getElementById("loginForm").style.display = "none";
}



function signup() {

    const name = document.getElementById("signupName").value.trim();

    const email = document.getElementById("signupEmail").value.trim();

    const password = document.getElementById("signupPassword").value;

    if (!name || !email || !password) {

        alert("Please fill all fields.");

        return;
    }

    const user = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem(
        "user",
        JSON.stringify(user)
    );

    alert("Account created successfully!");

    showLogin();

    document.getElementById("signupName").value = "";
    document.getElementById("signupEmail").value = "";
    document.getElementById("signupPassword").value = "";
}




function login() {

    const email = document.getElementById("loginEmail").value.trim();

    const password =
        document.getElementById("loginPassword").value;

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    if (
        user &&
        user.email === email &&
        user.password === password
    ) {

        localStorage.setItem(
            "isLoggedIn",
            "true"
        );

        alert("Login Successful!");

        window.location.href = "index.html";

    } else {

        alert("Invalid Email or Password");
    }
}




if (
    localStorage.getItem("isLoggedIn") === "true"
) {

    window.location.href = "index.html";
}