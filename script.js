// Seleciona o container principal de vídeos e todos os elementos de vídeo
const videosContainer = document.querySelector('.vidios-container');
const videos = document.querySelectorAll('video');

// --- Funcionalidade de Auto Play/Pause ao Rolar ---

// Cria um observador de interseção para verificar quando os vídeos estão visíveis
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // Se o vídeo está visível em 80% ou mais
        if (entry.isIntersecting) {
            // Dá play no vídeo
            entry.target.play();
        } else {
            // Pausa o vídeo se ele não estiver mais visível
            entry.target.pause();
        }
    });
}, { threshold: 0.8 }); // O vídeo precisa estar 80% visível para acionar a função

// Observa cada vídeo
videos.forEach(video => {
    observer.observe(video);
});

// --- Funcionalidade Play/Pause ao Clicar no Vídeo ---
videos.forEach(video => {
    video.addEventListener('click', () => {
        if (video.paused) {
            video.play();
        } else {
            video.pause();
        }
    });
});

// --- Funcionalidade de Curtir (Coração) ---
const likeIcons = document.querySelectorAll('.fa-heart');

likeIcons.forEach(icon => {
    icon.addEventListener('click', () => {
        // Alterna a classe 'liked' para mudar a cor do coração (você precisará adicionar o CSS para isso)
        icon.classList.toggle('liked');
        let likeCountSpan = icon.nextElementSibling; // Pega o span que exibe a contagem
        let currentLikes = parseInt(likeCountSpan.textContent.replace('k', '00')) || 0; // Converte para número

        if (icon.classList.contains('liked')) {
            // Se curtiu, incrementa e muda a cor
            likeCountSpan.textContent = (currentLikes + 1).toLocaleString(); // Formata para exibir 'k' se necessário
            icon.style.color = 'red'; // Muda a cor para vermelho
        } else {
            // Se descurtiu, decrementa e retorna a cor padrão
            likeCountSpan.textContent = (currentLikes - 1).toLocaleString();
            icon.style.color = ''; // Volta para a cor padrão (branco ou a definida no CSS)
        }
    });
});

// --- Funcionalidade de Mute/Unmute ao Clicar no Ícone de Volume ---
const volumeControls = document.querySelectorAll('.volume-control');

volumeControls.forEach((control, index) => {
    const video = videos[index]; // Pega o vídeo correspondente ao controle de volume
    const volumeIcon = control.querySelector('i');

    control.addEventListener('click', () => {
        if (video.muted) {
            video.muted = false; // Desmuta o vídeo
            volumeIcon.classList.remove('fa-volume-mute');
            volumeIcon.classList.add('fa-volume-up'); // Muda o ícone para volume ativado
        } else {
            video.muted = true; // Muta o vídeo
            volumeIcon.classList.remove('fa-volume-up');
            volumeIcon.classList.add('fa-volume-mute'); // Muda o ícone para volume mutado
        }
    });
});

// --- Funcionalidade de Comentários ---
const commentIcons = document.querySelectorAll('.fa-comment');
commentIcons.forEach(icon => {
    icon.addEventListener('click', () => {
        alert('Funcionalidade de Comentários (a ser implementada)');
    });
});

// --- Funcionalidade de Compartilhamento ---
const shareIcons = document.querySelectorAll('.fa-share');
shareIcons.forEach(icon => {
    icon.addEventListener('click', () => {
        alert('Funcionalidade de Compartilhamento (a ser implementada)');
    });
});

// --- Funcionalidade de Rolagem (mantida, mas sem o .scroll-dot que não existe no HTML) ---
videosContainer.addEventListener('scroll', updateScrollIndicator);

function updateScrollIndicator() {
    const scrollPosition = videosContainer.scrollTop;
    const videoHeight = videosContainer.clientHeight;
    const currentVideoIndex = Math.floor(scrollPosition / videoHeight);
    
    // Lógica para atualizar indicadores de rolagem (se você adicioná-los no HTML)
    // Exemplo: Se houvesse '.scroll-dot' no HTML, a lógica para eles viria aqui.
}

// --- Funcionalidade de Navegação do Footer ---
const footerItems = document.querySelectorAll('.app-footer .footer-item');

footerItems.forEach(item => {
    item.addEventListener('click', () => {
        // Remove a classe 'active' de todos os itens do footer
        footerItems.forEach(fItem => fItem.classList.remove('active'));
        // Adiciona a classe 'active' apenas ao item clicado
        item.classList.add('active');

        // Lógica específica para cada item do footer
        const itemText = item.querySelector('.footer-text');
        if (itemText && itemText.textContent === 'Início') {
            // Rola para o topo do container de vídeos
            videosContainer.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (itemText && itemText.textContent === 'Descobrir') {
            alert('Funcionalidade Descobrir (a ser implementada)');
        } else if (item.querySelector('.fa-plus')) {
            alert('Funcionalidade Adicionar Vídeo (a ser implementada)');
        } else if (itemText && itemText.textContent === 'Caixa de Entrada') {
            alert('Funcionalidade Caixa de Entrada (a ser implementada)');
        } else if (itemText && itemText.textContent === 'Eu') {
            alert('Funcionalidade Perfil (a ser implementada)');
        }
    });
});

// --- Funcionalidade de Navegação do Header (Seguindo/Pesquisar) ---
const headerItems = document.querySelectorAll('.app-header .header-item');

headerItems.forEach(item => {
    item.addEventListener('click', () => {
        // Remove a classe 'active' de todos os itens do header
        headerItems.forEach(hItem => hItem.classList.remove('active'));
        // Adiciona a classe 'active' apenas ao item clicado
        item.classList.add('active');

        // Lógica específica para cada item do header
        if (item.textContent.includes('Pesquisar')) {
            alert('Funcionalidade Pesquisar (a ser implementada)');
        } else if (item.textContent.includes('Seguindo')) {
            // Nenhuma ação específica para 'Seguindo' além de ativar o estilo
        }
    });
});
