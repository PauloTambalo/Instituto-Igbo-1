// Insere ano no rodapé
document.getElementById('ano')?.textContent = new Date().getFullYear();
document.getElementById('ano2')?.textContent = new Date().getFullYear();

// Máscaras simples (sem lib) para CPF, telefone e CEP
function cpfMask(value){
  return value.replace(/\D/g,'').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d{1,2})$/,'$1-$2');
}

function telefoneMask(value){
  return value.replace(/\D/g,'').replace(/(\d{2})(\d)/,'($1) $2').replace(/(\d{5})(\d)/,'$1-$2');
}

function cepMask(value){
  return value.replace(/\D/g,'').replace(/(\d{5})(\d)/,'$1-$2');
}

window.addEventListener('DOMContentLoaded', function(){
  const cpf = document.getElementById('cpf');
  const tel = document.getElementById('telefone');
  const cep = document.getElementById('cep');

  if(cpf){ cpf.addEventListener('input', e => { e.target.value = cpfMask(e.target.value); }); }
  if(tel){ tel.addEventListener('input', e => { e.target.value = telefoneMask(e.target.value); }); }
  if(cep){ cep.addEventListener('input', e => { e.target.value = cepMask(e.target.value); }); }

  const form = document.getElementById('cadastroForm');
  if(form){
    form.addEventListener('submit', function(ev){
      if(!form.checkValidity()){
        ev.preventDefault();
        alert('Por favor, verifique os campos preenchidos e corrija os erros antes de enviar.');
      } else {
        ev.preventDefault();
        alert('Cadastro enviado com sucesso (simulação).');
        form.reset();
      }
    });
  }
});
