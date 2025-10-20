function insert(num) {
    var numero = document.getElementById('resultado').innerHTML
    document.getElementById('resultado').innerHTML = numero + num

}

function clean() {

    document.getElementById('resultado').innerHTML = "";
}

function back() {

    var resultado = document.getElementById('resultado').innerHTML;
    document.getElementById('resultado').innerHTML = resultado.substring(0, resultado.length - 1);
}

function calcular() {

    var resultado = document.getElementById('resultado').innerHTML;
    if (resultado) {
        document.getElementById('resultado').innerHTML = eval(resultado);
    }
    else {
        document.getElementById('resultado').innerHTML = "Nada...";
    }

    document.getElementById('enviar').addEventListener("click", handleClick)
  
}

document.pessoal.addEventListener("submit", function (event) {
    event.preventDefault();

    Swal.fire({
        title: 'Tudo certo',
        text: 'Seu cadastro foi efetuado corretamente!',
        icon: 'success',
    })
});

