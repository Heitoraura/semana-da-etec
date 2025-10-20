// function questoes1() {
//     event.preventDefault();

//     const form1 = document.formquiz1;
//     const respostasCorretas = {
//         FIF: "Prompt de Comando",
//         FIF1: "Montar gráficos e planilhas",
//         FIF2: "Para mudar a cor do texto",
//         DDL: "Para editar imagens",
//         DDL1: "Photophea",
//         DDL2: "Aparece uma tela e pergunta o que fazer com a área selecionada",
//         PWE: "Dar um Auto-Save",
//         PWE1: "TailWind, BootStrap e Angular",
//         PWE2: "Python, Go e Java"
//     };

//     let pontuacao = 0;

//     for (const pergunta in respostasCorretas) {
//         const respostaCorreta = respostasCorretas[pergunta];
//         const campo = form1[pergunta];
//         const selecionado = campo.value;

//         // Limpa estilos antigos
//         campo.classList.remove("correct", "incorrect");

//         if (selecionado === "") {
//             alert(`Obrigatório responder a pergunta: ${pergunta}`);
//             return;
//         }

//         if (selecionado === respostaCorreta) {
//             pontuacao++;
//             campo.classList.add("correct");
//         } else {
//             campo.classList.add("incorrect");
//         }

//         // Desabilita o campo após correção
//         campo.disabled = true;
//     }

//     window.localStorage.setItem('pontuacao', pontuacao);

//     Swal.fire({
//         title: 'Tudo certo!',
//         text: `Sua nota foi: ${pontuacao}/9`,
//         icon: 'success',
//     });
// }
