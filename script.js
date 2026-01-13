/*
se uma condição for verdadeira
    faz uma ação
senão 
    faz outra ação

sintaxe javascript:

if(condição for verdadeira){
    faz uma ação
}else{
    faz outra ação
}

if(os campo de nome estiver preenchido && campo de e-mail estiver preenchido){
    envie os dados
}else{
    peça a usuária que preencha os campos nome e email
}
*/


document.getElementById("botaoEnviar").addEventListener("click", validaFormulario)


function validaFormulario(){
    if(document.getElementById("nome").value != "" && document.getElementById("email").value != "" && document.getElementById("telefone").value != ""){
        alert("Prontinho! Você receberá as novidades por email.")
    }else{
        alert("Por favor, preencha os campos NOME, EMAIL e TELEFONE.")
}
}

