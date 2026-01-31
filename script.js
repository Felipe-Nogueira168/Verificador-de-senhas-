function analisarSenha() {
    // 1. Pega o que o usuário digitou e os elementos da tela
    const senha = document.getElementById("senha-usuario").value;
    const barra = document.getElementById("barra-forca");
    const texto = document.getElementById("texto-resultado");

    // 2. Se a senha estiver vazia, a barra some
    if (senha.length === 0) {
        barra.style.width = "0%";
        texto.innerText = "";
        return;
    }

    // 3. Lógica do Detetive: quanto mais letras, mais a barra cresce
    let forca = 0;

    if (senha.length > 4) forca += 33; // Senha curta
    if (senha.length > 8) forca += 33; // Senha média
    if (senha.length > 12) forca += 34; // Senha longa

    // 4. Muda a cor e o texto baseado na força
    barra.style.width = forca + "%";

    if (forca <= 33) {
        barra.style.backgroundColor = "#ff4d4d"; // Vermelho
        texto.innerText = "Senha Fraca ❌";
        texto.style.color = "#ff4d4d";
    } else if (forca <= 66) {
        barra.style.backgroundColor = "#ffd93d"; // Amarelo
        texto.innerText = "Senha Média ⚠️";
        texto.style.color = "#ffd93d";
    } else {
        barra.style.backgroundColor = "#6bcb77"; // Verde
        texto.innerText = "Senha Forte! ✅";
        texto.style.color = "#6bcb77";
    }
}