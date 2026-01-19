// Revelar fotos ao rolar
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.memoria').forEach((el) => observer.observe(el));

// Sumir intro suavemente
window.addEventListener('scroll', function() {
    const headerOverlay = document.querySelector('.overlay');
    let scrollPos = window.scrollY;
    if (scrollPos > 50) {
        headerOverlay.style.opacity = 1 - (scrollPos / 700);
    } else {
        headerOverlay.style.opacity = 1;
    }
});

// Botão "Não" fugitivo
function foge() {
    const btnNao = document.getElementById('nao');
    const larguraJanela = window.innerWidth - 150;
    const alturaJanela = window.innerHeight - 150;

    const novoX = Math.random() * larguraJanela;
    const novoY = Math.random() * alturaJanela;

    btnNao.style.position = 'fixed';
    btnNao.style.left = novoX + 'px';
    btnNao.style.top = novoY + 'px';
}

// Sucesso no SIM!
function aceitou() {
    alert("ELE DISSE SIM! ❤️ O Esdras e o Guilherme agora são oficiais! Prepare o coração!");
    // Opcional: window.location.href = "seu_link_do_whatsapp_aqui";
}