
var setaDireita = window.document.getElementById('seta-direita');
var setaEsquerda = window.document.getElementById('seta-esquerda');
var bruna = window.document.getElementById('bruna');
var leonardo = window.document.getElementById('leonardo'); 
var samanta = window.document.getElementById('samanta');
/*
    function rolarPdireita() {
      bruna.style = 'display: none;';
      samanta.style = 'display: flex;';
      setaDireita.style = 'display: none;';
      setaEsquerda.style = 'display: flex; margin-right: 12%;';
    }

    function rolarPesquerda() {
      bruna.style = 'display: flex;';
      samanta.style = 'display: none;';
      setaEsquerda.style = 'display: none;';
      setaDireita.style = 'display: flex; ';
    }*/

function rolarPdireita() {
  bruna.style.display = 'none';
  samanta.style.display = 'flex';
  setaDireita.style.display = 'none';
  setaEsquerda.style.display = 'flex';
  caixas.style.transform = 'translateX(-30px)';
}

function rolarPesquerda() {
  bruna.style.display = 'flex';
  samanta.style.display = 'none';
  setaEsquerda.style.display = 'none';
  setaDireita.style.display = 'flex';
 caixas.style.transform = 'translateX(30px)';
  }



