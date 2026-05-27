// Aguarda o DOM (HTML) carregar completamente
document.addEventListener("DOMContentLoaded", () => {
    
    const btnSaibaMais = document.getElementById("btn-saiba-mais");

    // Efeito de rolagem suave ao clicar no botão inicial
    if (btnSaibaMais) {
        btnSaibaMais.addEventListener("click", () => {
            const secaoSobre = document.getElementById("sobre");
            secaoSobre.scrollIntoView({ behavior: "smooth" });
        });
    }

    console.log("Site informativo RAD (Versão Otimizada sem Imagens) carregado. 🌱");
});
