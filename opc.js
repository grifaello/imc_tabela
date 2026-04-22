export function calcularImc(peso, altura){
    let imc = peso / (altura * altura);
    return imc
}

export function classificarImc (imc) {

if (imc < 18.5) {
return "ABAIXO DO PESO";

}
if (imc < 25) {
return "PESO NORMAL";
    
}
    
if (imc < 30) {
return "SOBREPESO";
}

if (imc < 35) {

return "OBESIDADE GRAU I";
}

if (imc < 40) {

return "OBESIDADE GRAU II";
}

return "OBESIDADE GRAU III";
}