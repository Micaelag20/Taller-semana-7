const boton = document.getElementById("regBtn")

/*Se agrega la función de validar formulario*/
function validarFormulario() {
    let nombre = document.getElementById("nombre").value.trim();
    let apellido = document.getElementById("apellido").value.trim();
    let email = document.getElementById("email").value.trim();
    let password1 = document.getElementById("password1").value.trim();
    let password2 = document.getElementById("password2").value.trim();
    let terminos = document.getElementById('terminos').checked

    // validar campos vacios
    const inputs = document.querySelectorAll(".row input")
    let camposVacios = false;

    inputs.forEach(input => {
        if (input.type !== "checkbox" && input.value.trim() === ""){
            camposVacios = true
        }
    })

    if (camposVacios){
        showAlertError();
        return;
    }

    // validar que las contraseñas sean iguales
    if (password1 !== password2) {
        showAlertError();
        return
    } 

    // La contraseña debe tener al menos 6 caracteres.
    if (password1.length < 6) {
        showAlertError();
        return;
    }

     // terminos 
    if (!terminos) {
        showAlertError();
        return;
    }

    showAlertSuccess();
}

function showAlertSuccess() {
    document.getElementById("alert-success").classList.add("show");
}

function showAlertError() {
    document.getElementById("alert-danger").classList.add("show");
}

boton.addEventListener("click", function() {
    validarFormulario();
});






  


  