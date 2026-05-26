document.addEventListener('DOMContentLoaded', () => {
    const postForm = document.getElementById('post-form');
    const feed = document.getElementById('announcements-feed');
    const toggleContrast = document.getElementById('toggle-contrast');
    const btnTtsWelcome = document.getElementById('tts-welcome');

    // Banco de dados simulado inicial (Avisos padrão)
    const initialAnnouncements = [
        {
            title: "Uso Obrigatório de Protetor Auricular na Linha 2",
            content: "A partir de amanhã, a medição de ruídos na Linha 2 exige proteção reforçada. Evite multas e proteja sua saúde.",
            category: "⚠️ Segurança"
        },
        {
            title: "Campanha Logística Verde: Meta Zero Papel",
            content: "Substituímos todos os relatórios impressos por este painel digital. Menos lixo, mais eficiência para o nosso setor.",
            category: "🌱 Sustentabilidade"
        }
    ];

    // Função para renderizar um aviso na tela
    function createAnnouncementCard(announcement) {
        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
            <span class="card-tag">${announcement.category}</span>
            <h3>${announcement.title}</h3>
            <p>${announcement.content}</p>
            <button class="btn-listen-card">🔊 Ouvir Comunicado</button>
        `;

        // Evento de Text-to-Speech (Acessibilidade por Áudio)
        const listenBtn = card.querySelector('.btn-listen-card');
        listenBtn.addEventListener('click', () => {
            speakText(`${announcement.title}. Categoria: ${announcement.category}. Conteúdo: ${announcement.content}`);
        });

        feed.prepend(card);
    }

    // Inicializar feed com dados padrão
    initialAnnouncements.forEach(createAnnouncementCard);

    // Evento de envio do formulário (Criar novo aviso)
    postForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const newAnnouncement = {
            title: document.getElementById('title').value,
            content: document.getElementById('content').value,
            category: document.getElementById('category').value
        };

        createAnnouncementCard(newAnnouncement);
        postForm.reset();

        // Feedback sonoro opcional para acessibilidade
        speakText("Novo comunicado publicado com sucesso no mural digital.");
    });

    // Função de Acessibilidade: Text-to-Speech (Síntese de Voz)
    function speakText(text) {
        if ('speechSynthesis' in window) {
            // Cancela leituras anteriores em andamento
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'pt-BR';
            window.speechSynthesis.speak(utterance);
        } else {
            alert("A tecnologia de leitura de texto não é suportada neste navegador.");
        }
    }

    // Ouvir a introdução da página
    btnTtsWelcome.addEventListener('click', () => {
        speakText("Bem-vindo ao IndusConnect, o seu mural digital acessível e sustentável. Abaixo você pode ler ou ouvir os avisos da fábrica.");
    });

    // Alternar Alto Contraste (Acessibilidade Visual)
    toggleContrast.addEventListener('click', () => {
        document.body.classList.toggle('high-contrast');
    });
});