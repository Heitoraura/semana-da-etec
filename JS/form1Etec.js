function questoes() {
    window.localStorage.setItem('pontuacao', 0)
    var pontuacao = parseInt(window.localStorage.getItem('pontuacao'));
    
    event.preventDefault()

    const form = document.formquiz

    const APSInput = form.APS //nome do formulário (form) nome do name da pergunta (APS) ficou assim form.APS
    const APS1Input = form.APS1
    const APS2Input = form.APS2
    const BDInput = form.BD
    const BD1Input = form.BD1
    const BD2Input = form.BD2
    const TPAInput = form.TPA
    const TPA1Input = form.TPA1
    const TPA2Input = form.TPA2
    
    // condição do valor vazio
    if(APSInput.value === ""){
        alert('Obrigatório responder a pergunta 1')
        return
    } 
    
    else if (APSInput.value === "Microsoft Visio") { 
        pontuacao = pontuacao + 1; 

    }


    if (APS1Input.value === ""){
        alert('Obrigatório responder a pergunta 2')
        return
    }else if (APS1Input.value === "Gerenciamento de um ciclo de sistema") { 
        pontuacao = pontuacao + 1; 

    }

    if(APS2Input.value === ""){
        alert('Obrigatório responder a pergunta 3')
        return
    }
   else if (APS2Input.value === "Análise e Projetos de sistemas") { 
        pontuacao = pontuacao + 1; 

    }
 
    if(BDInput.value === ""){
       
        alert('Obrigatório responder a pergunta 4')
        return 
    }
    else if (BDInput.value === "SSMS e Visual Studio")  { 
        pontuacao = pontuacao + 1; 

    }

    if(BD1Input.value === "SSMS e Visual Studio"){
        alert('Obrigatório responder a pergunta 5')
        return  
    }
    else if (BD1Input.value === "Exibições"){ 
        pontuacao = pontuacao + 1; 

    }

    if(BD2Input.value === ""){
        alert('Obrigatório responder a pergunta 6')
        return  

    }else if (BD2Input.value === "SQL") { 
        pontuacao = pontuacao + 1; 

    }

    if(TPAInput.value === ""){
        alert('Obrigatório responder a pergunta 7')
        return
    }
    else if (TPAInput.value === "TPA") { 
        pontuacao = pontuacao + 1; 

    }

    if(TPA1Input.value === ""){
        alert('Obrigatório responder a pergunta 8')
        return
    }

    else if (TPA1Input.value === "Português") { 
        pontuacao = pontuacao + 1; 

    }

    
    if(TPA2Input.value === ""){
        alert('Obrigatório responder a pergunta 9')
        return
    }

    else if (TPA2Input.value === "Treinar lógica de programação") { 
        pontuacao = pontuacao + 1; 

    }

    window.location.replace('../HTML/form2semanadaEtec.html')

    console.log('form 1 +' + pontuacao)

    window.localStorage.setItem('pontuacao', pontuacao)

}//onde fecha a função

Swal.fire({
    title: 'Tudo certo',
    text: `Sua nota foi: ${pontuacao}!`, // `${}`  coloca a variável dentro das chaves (melhora a sua memória Ram)
    icon: 'success',
})


function questoes1() {
    var pontuacao = parseInt(window.localStorage.getItem('pontuacao'));

    event.preventDefault()

    const form1 = document.formquiz1

     const FIFInput = form1.FIF
     const FIF1Input = form1.FIF1
     const FIF2Input = form1.FIF2
     const DDLInput = form1.DDL
     const DDL1Input = form1.DDL1
     const DDL2Input = form1.DDL2
     const PWEInput = form1.PWE
     const PWE1Input = form1.PWE1
     const PWE2Input = form1.PWE2  

    
    if(FIFInput.value === ""){
        alert('Obrigatório responder a pergunta 10')
        return
    } else if (FIFInput.value === "Prompt de Comando") { 
        pontuacao = pontuacao + 1; 

    }

    
    if(FIF1Input.value === ""){
        alert('Obrigatório responder a pergunta 11')
        return
    } else if (FIF1Input.value === "Montar gráficos e planilhas") { 
        pontuacao = pontuacao + 1; 

    }

    
    if(FIF2Input.value === ""){
        alert('Obrigatório responder a pergunta 12')
        return
    } else if (FIF2Input.value === "Para mudar a cor do texto") { 
        pontuacao = pontuacao + 1; 

    }

   
    if(DDLInput.value === ""){
        alert('Obrigatório responder a pergunta 13')
        return
    } else if (DDLInput.value === "Para editar imagens")  { 
        pontuacao = pontuacao + 1; 

    }

    
    if(DDL1Input.value === ""){
        alert('Obrigatório responder a pergunta 14')
        return
    } else if (DDL1Input.value === "Photophea") { 
        pontuacao = pontuacao + 1; 

    }

    
    if(DDL2Input.value === ""){
        alert('Obrigatório responder a pergunta 15')
        return
    } else if (DDL2Input.value === "Aparece uma tela e pergunta o que fazer com a área selecionada") { 
        pontuacao = pontuacao + 1; 

    }

    
    if(PWEInput.value === ""){
        alert('Obrigatório responder a pergunta 16')
        return
    } else if (PWEInput.value === "Dar um Auto-Save") { 
        pontuacao = pontuacao + 1;

    }

    
    if(PWE1Input.value === ""){
        alert('Obrigatório responder a pergunta 17')
        return
    } else if (PWE1Input.value === "TailWind, BootStrap e Angular") { 
        pontuacao = pontuacao + 1; 

    }
 
    
    if(PWE2Input.value === ""){
        alert('Obrigatório responder a pergunta 18')
        return
    } else if (PWE2Input.value === "Python, Go e Java") { 
        pontuacao = pontuacao + 1; 
        
    }

    window.localStorage.setItem('pontuacao', pontuacao)
    // Camel Case > questoesUsuarios
    // snake_case > questoes_usuarios

    console.log('form 2 +' + pontuacao)

    Swal.fire({
        title: 'Tudo certo',
        text: `Sua nota foi: ${pontuacao}!`, // `${}`  coloca a variável dentro das chaves (melhora a sua memória Ram)
        icon: 'success',
    })





/*  const form = document.getElementById('quiz-form');
 const resultadoDiv = document.getElementById('resultado');

 form.addEventListener('submit', function(event) {
   event.preventDefault(); // Impede o envio padrão do formulário
  
   let pontuacao = 0;
 const respostasCorretas = {
    pergunta1: 'certo',
    pergunta2: 'certo'
   };

Coleta as respostas do usuário
   const resposta1 = form.elements['pergunta1'].value;
   const resposta2 = form.elements['pergunta2'].value;
  
Verifica as respostas e ajusta a pontuação
   if (resposta1 === respostasCorretas.pergunta1) {
    pontuacao++;
   }
   if (resposta2 === respostasCorretas.pergunta2) {
    pontuacao++;
  }
  
   Exibe o resultado
   resultadoDiv.innerHTML = `<p>Você fez ${pontuacao} pontos!</p>`;
 });*/
}