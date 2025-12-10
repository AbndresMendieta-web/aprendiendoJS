let num1 = 4;
let num2 = 5;

let sum, res, mult, div;

// declarar una funcion -> encapsular y reutilizar codigo 
function sumar (val1, val2) {
    res = val1 + val2
    return res;
}

console.log("llamando la funcion sumar: ")
console.log(sumar(6, 8))



function restar (val1, val2) {
    res = val1 - val2
    return res;
}

console.log("llamando la funcion restar: ")
console.log(restar(6, 8))


function multiplicar (val1, val2) {
    res = val1 * val2
    return res;
}

console.log("llamando la funcion multiplicar: ")
console.log(multiplicar(6, 8))


function dividir (val1, val2) {
    res = val1 / val2
    return res;
}

console.log("llamando la funcion dividir: ")
console.log(dividir(6, 8))


