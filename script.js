function calcular(operador){
  const num1 = parseFloat(document.getElementById('num1').value);
  const num2 = parseFloat(document.getElementById('num2').value);
  let resultado;

  if(isNaN(num1) || isNaN(num2)) {
    resultado = "POR FAVOR DIGITE DOIS NÚMEROS VALÍDO."
  } else {
    switch (operador) {
      case '+':
        resultado = num1 + num2
        break;

      case '-':
        resultado = num1 - num2
        break;

       case '/':
      resultado = num2 !== 0 ? num1 / num2 : "ERRO: DE DIVISÃO, NÃO E DIVIDE NADA POR ZERO." ;
      break; 

      case '*':
        resultado = num1 * num2
        break;

        case '@':
          resultado = num1 * num2 / 100
          break;

    }
  }

    document.getElementById('resultado').innerText = "Resultado " + resultado; 
}