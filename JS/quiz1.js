document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("frmparte1");

    // Respostas Corretas
    const respostasCorretas = {
        APS: "Microsoft Visio",
        APS1: "Gerenciamento de um ciclo de sistema",
        APS2: "Análise e Projetos de sistemas",
        BD: "SSMS e Visual Studio",
        BD1: "Exibições",
        BD2: "SQL",
        TPA: "TPA",
        TPA1: "Português",
        TPA2: "Treinar lógica de programação"
    };

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        let pontuacao = 0;
        let total = Object.keys(respostasCorretas).length;
        let perguntasNaoRespondidas = [];
        let respostasCertas = [];
        let respostasErradas = [];

        for (let nome in respostasCorretas) {
            const inputs = document.getElementsByName(nome);
            let foiRespondida = Array.from(inputs).some(input => input.checked);
            if (!foiRespondida) {
                perguntasNaoRespondidas.push(nome);
            }
        }

        if (perguntasNaoRespondidas.length > 0) {
            Swal.fire({
                icon: 'warning',
                title: 'Atenção!',
                text: 'Você deixou uma ou mais perguntas sem responder. Complete todas antes de enviar!',
                confirmButtonText: 'OK'
            });
            return;
        }

        for (let nome in respostasCorretas) {
            const inputs = document.getElementsByName(nome);
            let acertou = false;
            let respostaUsuario = "";

            inputs.forEach(input => {
                const label = input.parentElement;
                label.style.color = "black";
                label.style.fontWeight = "normal";

                if (input.checked) {
                    respostaUsuario = input.value;
                    if (input.value === respostasCorretas[nome]) {
                        acertou = true;
                    } else {
                        // resposta incorreta
                    }
                }
            });

            if (acertou) {
                respostasCertas.push(`✅ <strong>${nome}</strong>: ${respostasCorretas[nome]}`);
                pontuacao++;
            } else {
                respostasErradas.push(`⛔ <strong>${nome}</strong>: Você respondeu <em>"${respostaUsuario}"</em>, o correto era <em>"${respostasCorretas[nome]}"</em>`);
            }
        }

        form.querySelector("button[type='submit']").disabled = true;

        let resultadoHTML = `
            <p><strong>Você acertou ${pontuacao} de ${total} questões!</strong></p>
            <hr>
            <h4>✅ Respostas Corretas:</h4>
            <ul>${respostasCertas.map(r => `<li>${r}</li>`).join("")}</ul>
            <h4>⛔ Respostas Incorretas:</h4>
            <ul>${respostasErradas.map(r => `<li>${r}</li>`).join("")}</ul>
        `;

        Swal.fire({
            title: 'Resultado do Quiz',
            html: resultadoHTML,
            icon: 'info',
            width: 600,
            confirmButtonText: 'OK'
        });
        const botaoProximo = document.getElementById('irparaparte2');
        botaoProximo.style.display="block"
        botaoProximo.addEventListener('click', function() {
  
            window.location.href = 'form2semanadaEtec.html';
             btnProxima.style.display = "block"; 
          });
        

        // Redirecionamento opcional
        /*
        setTimeout(() => {
            window.location.href = "../HTML/form2semanadaEtec.html";
        }, 3000);
        */
    });
});
