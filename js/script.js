const contador = document.getElementById('contador');
const btnIncrementar = document.getElementById('incrementar');
const btnDecrementar = document.getElementById('decrementar');


 if (contador && btnIncrementar && btnDecrementar) {
  let valor = 0;

 
  btnIncrementar.addEventListener('click', () => {
    valor++;
    contador.textContent = valor;
  });

  
  btnDecrementar.addEventListener('click', () => {
    valor--;
    contador.textContent = valor;
  });
} else {
  console.error('Os elementos do DOM não foram encontrados!');
}