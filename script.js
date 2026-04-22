import { calcularImc, classificarImc } from './opc.js'

let trs = document.querySelectorAll('tbody tr')

trs.forEach(tr => {
    let peso = parseFloat(tr.querySelector('.peso').textContent)
    let altura = parseFloat(tr.querySelector('.altura').textContent)

    let resultado = calcularImc(peso, altura)

    let imcCell = tr.querySelector('.imc')
    imcCell.textContent = resultado.toFixed(1)
    
    let imcClassificado = classificarImc(resultado)
    
    let classificacao = tr.querySelector('.classificacao')
    classificacao.textContent = imcClassificado

if (resultado < 18.5) {
    tr.style.backgroundColor = '#eec6c6'
} else if (resultado < 25) {
    tr.style.backgroundColor = '#ffffff' 
} else if (resultado < 30) {
    tr.style.backgroundColor = '#edf4d8' 
} else if (resultado < 35) {
    tr.style.backgroundColor = '#cb9c9c' 
} else if (resultado < 40) {
    tr.style.backgroundColor = '#6f3939' 
} else {
    tr.style.backgroundColor = '#350a0a' 
}
})