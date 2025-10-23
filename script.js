document.addEventListener('DOMContentLoaded', function() {
    
    // O vCard Data é mantido APENAS para o QR Code.
    // O botão de salvar usará o link do Google Drive abaixo.
    const vcardData = `BEGIN:VCARD
VERSION:3.0
N:de Souza;Salesio;;;
FN:Salesio de Souza
TEL;TYPE=CELL,VOICE;PREF:+5546999765576
EMAIL:salesioninja@gmail.com
URL;TYPE=Site:https://acessaronline.com.br
URL;TYPE=Instagram:https://instagram.com/professor.salesio
URL;TYPE=YouTube:https://youtube.com/@salesioninja
URL;TYPE=TikTok:https://tiktok.com/@salesio_ninja
NOTE:Contato salvo a partir do Cartão Digital.
END:VCARD`;
    
    // Link de Download Direto do Google Drive (ID: 1hA9WBr1lasf-HeIQC_fbooERZHPtOLRi)
    const googleDriveLink = "https://drive.google.com/uc?export=download&id=1hA9WBr1lasf-HeIQC_fbooERZHPtOLRi";


    // 1. GERA O QR CODE (Mantido)
    const qrCodeImg = document.getElementById('qr-code-img');
    if (qrCodeImg) {
        // Gera o QR Code com os dados do vCard na memória
        const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(vcardData)}&color=1e293b&bgcolor=ffffff&qzone=1`;
        qrCodeImg.src = qrCodeUrl;
        qrCodeImg.alt = 'QR Code para salvar o contato de Salesio de Souza';
    } else {
        console.error('Elemento de imagem "qr-code-img" não foi encontrado.');
    }

    // 2. LÓGICA DO BOTÃO PARA USAR O LINK HOSPEDADO
    const saveButton = document.getElementById('save-contact-btn');
    if (saveButton) {
        saveButton.addEventListener('click', function handler(e) {
            e.preventDefault();

            const icon = document.getElementById('save-contact-icon');
            const text = document.getElementById('save-contact-text');

            try {
                // Ação 1: Abre o link de download direto.
                // Isso deve forçar o dispositivo a iniciar o download/abertura do VCF.
                window.open(googleDriveLink, '_self');

                // Ação 2: Fornece feedback visual de sucesso (opcional, mas bom para UX)
                if (icon) icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>';
                text.textContent = 'Baixando...';
                saveButton.classList.remove('bg-blue-600', 'hover:bg-blue-700');
                saveButton.classList.add('bg-green-600', 'cursor-not-allowed');
                // Não remove o listener se o download falhar por algum motivo,
                // permitindo que o usuário tente novamente.

            } catch (error) {
                console.error('Ocorreu um erro ao tentar usar o link do Drive:', error);
                text.textContent = 'Erro!';
            }
        });
    } else {
        console.error('Elemento do botão "save-contact-btn" não foi encontrado.');
    }
});