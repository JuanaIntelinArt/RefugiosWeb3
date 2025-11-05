document.addEventListener('DOMContentLoaded', () => {
    const connectButton = document.getElementById('connect-metamask');
    const statusElement = document.getElementById('metamask-status');
    const dashboard = document.getElementById('directors-dashboard');
    const rankingForm = document.getElementById('ranking-form');
    const rankingMessage = document.getElementById('ranking-message');


    // 1. Simulación de la conexión
    connectButton.addEventListener('click', () => {
        statusElement.textContent = '⏳ Solicitando acceso... (Simulación)';
        connectButton.disabled = true;

        setTimeout(() => {
            // Simulación exitosa
            const mockAccount = '0xAbC...3fGh'; 
            statusElement.innerHTML = `✅ **Conectado**. Dirección: ${mockAccount}`;
            
            // Ocultar el botón de conexión y mostrar el dashboard privado
            connectButton.style.display = 'none'; 
            dashboard.style.display = 'block';
            
            // Ocultamos la sección del logo para que el dashboard sea más limpio
            document.querySelector('.hero-section').style.display = 'none';

            // Aplicamos la clase que mantiene el fondo pero elimina el filtro de oscuridad
            document.body.classList.add('dashboard-background');
            
        }, 1500); // Espera 1.5 segundos para simular la billetera
    });

    // 2. Función de Donación MOCK
    window.iniciarDonacion = function() {
        alert("¡Gracias por donar! Aquí se abriría la ventana de confirmación de MetaMask para enviar tokens.");
    };

    // 3. Lógica del Formulario de Ranking MOCK
    rankingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const refugio = document.getElementById('refugio-id').value;
        const aciertos = document.getElementById('aciertos').value;
        const monto = document.getElementById('monto-recaudado').value;

        rankingMessage.style.color = 'green';
        rankingMessage.innerHTML = `👍 Datos enviados. Refugio ${refugio} registró ${aciertos} aciertos y ${monto} Bs.`;

        rankingForm.reset();
    });
});