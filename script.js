document.getElementById('cameraButton').addEventListener('click', async () => {
    const cameraFeed = document.getElementById('cameraFeed');

    // Verifica se o navegador suporta a API de mídia
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
            // Solicita acesso à câmera (somente vídeo)
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });

            // Anexa o stream de vídeo ao elemento <video>
            cameraFeed.srcObject = stream;
            cameraFeed.style.display = 'block'; // Mostra a pré-visualização da câmera

        } catch (error) {
            console.error('Erro ao acessar a câmera:', error);
            alert('Não foi possível acessar a câmera. Certifique-se de que o navegador tem permissão.');
        }
    } else {
        alert('Seu navegador não suporta a API de acesso à câmera.');
    }
});