let input = document.getElementById("cinput")

function num(num1){
    input.value += num1
}

function opr(opr1){ 
    input.value += opr1
}

function caculate(){
    let result = eval(input.value );
    input.value = result ;
}

function clr(){
    input.value= "";
}

function dltval(){
    input.value = input.value.slice(0, -1)
}