document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".galeria-cards .card");
    let cardAtivo = null;
    let playerMp3 = null;

    const arquivosMp3 = {
        samba: {
            arquivo: "P_ricles_-_At_Que_Durou_(mp3.pm).mp3",
            titulo: "Até Que Durou"
        },
        forro: {
            arquivo: "Luiz_Gonzaga_Jo_o_Da_Silva_-_Pra_N_o_Morrer_De_Tristeza_(mp3.pm).mp3",
            titulo: "Pra Não Morrer de Tristeza"
        },
        frevo: {
            arquivo: "Almir_Rouche_-_Voltei_Recife_22_(mp3.pm).mp3",
            titulo: "Voltei, Recife"
        },
        carimbo: {
            arquivo: "Dona_Onete_-_No_Meio_do_Pitiu_(mp3.pm).mp3",
            titulo: "No Meio do Pitiú"
        }
    };

    function pararMusica() {
        if (playerMp3) {
            playerMp3.pause();
            playerMp3.currentTime = 0;
            playerMp3 = null;
        }
        if (cardAtivo) {
            cardAtivo.classList.remove("tocando");
            const badge = cardAtivo.querySelector(".status-som");
            if (badge) badge.textContent = "Clique em cima para ouvir a música ♫";
            cardAtivo = null;
        }
    }

    function iniciarRitmo(chave, card) {
        const estavaTocandoEste = cardAtivo === card;
        pararMusica();

        if (estavaTocandoEste) return;

        const musica = arquivosMp3[chave];
        if (!musica) return;

        playerMp3 = new Audio(musica.arquivo);
        playerMp3.volume = 0.3;

        playerMp3.play().catch((erro) => {
            console.error("Erro ao reproduzir o MP3:", erro);
            alert("Verifique se o arquivo MP3 está dentro da pasta 'audio/' com o nome exato.");
            pararMusica();
        });

        playerMp3.addEventListener("ended", pararMusica);

        cardAtivo = card;
        card.classList.add("tocando");
        const badge = card.querySelector(".status-som");
        if (badge) badge.textContent = `Tocando: ${musica.titulo} ♫`;
    }

    cards.forEach((card) => {
        const titulo = card.querySelector("h3").textContent.trim().toLowerCase()
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "");

        let badge = card.querySelector(".status-som");
        if (!badge) {
            badge = document.createElement("span");
            badge.className = "status-som";
            card.appendChild(badge);
        }
        badge.textContent = "Clique em cima para ouvir a música ♫";

        card.addEventListener("click", () => {
            iniciarRitmo(titulo, card);
        });
    });
});