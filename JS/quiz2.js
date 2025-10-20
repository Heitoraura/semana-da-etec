document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("formquiz1");
    const btnProxima = document.getElementById("btnProxima");


    const respostasCorretas = {
        FIF: "Prompt de Comando",
        FIF1: "Montar gráficos e planilhas",
        FIF2: "Para mudar a cor do texto",
        DDL: "Para editar imagens",
        DDL1: "Photophea",
        DDL2: "Aparece uma tela e pergunta o que fazer com a área selecionada",
        PWE: "Dar um Auto-Save",
        PWE1: "TailWind, BootStrap e Angular",
        PWE2: "Python, Go e Java"
    };

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        let pontuacao = 0;
        let respostasCertas = [];
        let respostasErradas = [];
        let perguntasNaoRespondidas = [];

      
        for (let nome in respostasCorretas) {
            const inputs = document.getElementsByName(nome);
            const respondeu = Array.from(inputs).some(input => input.checked);
            if (!respondeu) perguntasNaoRespondidas.push(nome);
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
                        label.style.color = "";
                        label.style.fontWeight = "";
                        acertou = true;
                    } else {
                        label.style.color = "";
                        label.style.fontWeight = "";
                    }
                }
            });

            if (acertou) {
                pontuacao++;
                respostasCertas.push(`✅ <strong>${nome}</strong>: ${respostasCorretas[nome]}`);
            } else {
                respostasErradas.push(`❌ <strong>${nome}</strong>: Você respondeu "<em>${respostaUsuario}</em>", o correto era "<em>${respostasCorretas[nome]}</em>"`);
            }
        }

        let erros = Object.keys(respostasCorretas).length - pontuacao;

       
        form.querySelector("button[type='submit']").disabled = true;

      
        Swal.fire({
            title: 'Resultado do Quiz',
            html: `
                <p><strong>✅ Acertos:</strong> ${pontuacao}</p>
                <p><strong>❌ Erros:</strong> ${erros}</p>
                <hr>
                <h4>✅ Respostas Certas:</h4>
                <ul>${respostasCertas.map(r => `<li>${r}</li>`).join("")}</ul>
                <h4>⛔ Respostas Incorretas:</h4>
                <ul>${respostasErradas.map(r => `<li>${r}</li>`).join("")}</ul>
            `,
            icon: 'info',
            width: 600,
            confirmButtonText: 'Continuar'
        }).then(() => {
         
            btnProxima.style.display = "block";
            btnProxima.addEventListener("click", function () {
                window.location.href = "../HTML/aprofundamentosemanadaEtec.html";
            });
        });
    });
});
