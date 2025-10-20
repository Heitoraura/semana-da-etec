function exibir(){
    Swal.fire({
      title: 'Tudo certo',
      text: 'Seu login  foi efetuado corretamente!',
      icon: 'success',
    });
  }

  function cancelar(){
    document.getElementById('txtsecreto').value=null;
    document.getElementById('txtsecreto').focus();
  }

 /* function exibir(){
    Swal.fire({
      title: 'Falhou!',
      text: ' Você não forneceu dados suficientes',
      icon: 'error',
    });
  }

  function exibir() {
    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;

     if (usuario === "" || senha === "") {
      document.getElementById("resposta").innerText = "Preencha todos os campos.";}}*/
      
/*function mostrar(){
  const tela = document.getElementById("espacamento")
  //Arquivo html, onde está as crases//
  tela.innerHTML = `
   <div class="espacamento">
    
    <div class="esquerdo">
      <div class="imagem">
        <h1 style=" color:rgb(19, 19, 203);
                    text-shadow: 1.5px 2px 2px black;
                    font-size: bold;
                    font-family: 'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;
                    font-size: 40px;">Efetue o seu login</h1>

                     </div>
    </div>
    
    <div class="direito">
      <form>
        
        <div class="login">
        <h1>Login</h1>
      </div>
    
      <p class="resposta"></p>

        <div class="senha">
          <label for="usuario">Informe o seu email</label><br><br>
          <input class="input" type="text", placeholder="Ex:juninho@gmail.com"><br><br>
          <label for= "senha">Informe a sua senha</label><br><br>
          <input class="input"type="password" id="txtsecreto", placeholder="Ex:1234"><br><br>
          <button type="button" id="btnenviar" class="btn btn-primary" value="entrar"   onclick="exibir(); mostrar()">Entrar</button>
          <button type="reset" id="btncancelar" class="btn btn-danger" value="cancelar" onclick="cancelar()" >Cancelar</button>
        </div>
      </form>
    </div>
  </div>

}*/