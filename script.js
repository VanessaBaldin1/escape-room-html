var codigo1=""
var codigo2=""
var codigo3=""



function verificar1(){

var resposta=
document.getElementById("resposta1").value

if(confirm("Tem certeza da resposta?")){

if(resposta=="h1"){

alert("Correto! Código = 2")

codigo1="2"

}

else{

alert("Errado! A resposta certa é h1")

}

}

}



function verificar2(){

var resposta=
document.getElementById("resposta2").value

if(confirm("Tem certeza da resposta?")){

if(resposta=="img"){

alert("Correto! Código = 4")

codigo2="4"

}

else{

alert("Errado! A resposta certa é img")

}

}

}



function verificar3(){

var resposta=
document.getElementById("resposta3").value

if(confirm("Tem certeza da resposta?")){

if(resposta=="a"){

alert("Correto! Código = 9")

codigo3="9"

}

else{

alert("Errado! A resposta certa é a")

}

}

}



function senhaFinal(){

var senha=
document.getElementById("senha").value

var correta=
codigo1+codigo2+codigo3


if(senha==correta){

alert("SERVIDOR RESTAURADO")

alert("PARABÉNS DESENVOLVEDORA")

}

else{

alert("Senha incorreta")

}

}