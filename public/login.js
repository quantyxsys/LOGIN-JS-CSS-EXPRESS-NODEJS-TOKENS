const mensajeError = document.getElementsByClassName("error")[0];

document.getElementById('login-form').addEventListener("submit", async (e) => {

    e.preventDefault();

    const user = e.target.children.user.value;
    const password = e.target.children.password.value;

    const res = await fetch("http://localhost:4000/api/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            user,
            password
        })
    });

    const resJson = await res.json(); 

    console.log(resJson); 

    if (!res.ok) {
        mensajeError.classList.remove("escondido");
        return;
    }

    if (resJson.redirect) {
        window.location.href = resJson.redirect;
    }
});