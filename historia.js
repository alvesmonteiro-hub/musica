document.addEventListener("DOMContentLoaded", () => {
    const secaoHistoria = document.getElementById("secao-historia");
    const btnAudio = document.getElementById("btn-audio-historia");
    if (!secaoHistoria) return;

    const audio = new Audio("Meninos_de_Goias_-_Pelo_Telefone_(mp3.pm).mp3");
    audio.loop = true;
    audio.volume = 0.15;

    let pausadoManualmente = false;
    let secaoVisivel = true;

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
        if (pausadoManualmente || !secaoVisivel) return;
        audio.play()
            .then(() => atualizarBotao(true))
            .catch(() => atualizarBotao(false));
    }

    tentarTocar();

    const desbloquearAudio = () => {
        if (audio.paused && !pausadoManualmente && secaoVisivel) {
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

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            secaoVisivel = entry.isIntersecting;
            if (secaoVisivel) {
                tentarTocar();
            } else {
                audio.pause();
                atualizarBotao(false);
            }
        });
    }, { threshold: 0.2 });

    observer.observe(secaoHistoria);

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            audio.pause();
            atualizarBotao(false);
        } else if (secaoVisivel && !pausadoManualmente) {
            tentarTocar();
        }
    });
});