document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => new bootstrap.Tooltip(el));

const confirmar = document.querySelector("#confirmar");
if (confirmar) {
    confirmar.addEventListener("click", () => {
        const animal = document.querySelector("#favorito").value;
        document.querySelector("#resposta").textContent = "Boa escolha! Seu favorito é: " + animal + ".";
    });
}
