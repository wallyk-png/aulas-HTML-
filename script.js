function verificar() {

    let idade = document.getElementById("idade").value;

    if (idade < 15) {
        document.getElementById("resultado").innerText =
        "Categoria infantil";

    } else if (idade >= 15 && idade < 18) {

        document.getElementById("resultado").innerText =
        "Categoria juvenil";

    } else {

        document.getElementById("resultado").innerText =
        "Categoria adulto";
    }
}