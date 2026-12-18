document.addEventListener("DOMContentLoaded", () => {
    const btnAudio = document.querySelector("#btn-audio-curiosidades");

    const audio = new Audio("1_Negra_Li_-_Garota_de_Ipanema_(mp3.pm).mp3");
    audio.loop = true;
    audio.volume = 0.15;

    let pausadoManualmente = false;

    function atualizarBotao(tocando) {
        if (!btnAudio) return;
        if (tocando) {
            btnAudio.textContent = "⏸️ Pausar música ambiente";
            btnAudio.classList.add("tocando");
        } else {
            btnAudio.textContent = "🔊 Ouvir música ambiente";
            btnAudio.classList.remove("tocando");
        }
    }

    function tentarTocar() {
        if (pausadoManualmente) return;
        audio.play()
            .then(() => atualizarBotao(true))
            .catch(() => atualizarBotao(false));
    }

    tentarTocar();

    const desbloquearAudio = () => {
        if (audio.paused && !pausadoManualmente) {
            tentarTocar();
        }
        document.removeEventListener("click", desbloquearAudio);
        document.removeEventListener("keydown", desbloquearAudio);
    };

    document.addEventListener("click", desbloquearAudio);
    document.addEventListener("keydown", desbloquearAudio);

    if (btnAudio) {
        btnAudio.addEventListener("click", (e) => {
            e.stopPropagation();
            if (audio.paused) {
                pausadoManualmente = false;
                tentarTocar();
            } else {
                pausadoManualmente = true;
                audio.pause();
                atualizarBotao(false);
            }
        });
    }

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            audio.pause();
            atualizarBotao(false);
        } else if (!pausadoManualmente) {
            tentarTocar();
        }
    });
});