// script.js - hamburger toggle, modal open/close, toast simple
document.addEventListener('DOMContentLoaded', () => {
  // insert current year
  document.getElementById('ano')?.textContent = new Date().getFullYear();
  document.getElementById('ano2')?.textContent = new Date().getFullYear();

  // hamburger toggle
  const burger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  if(burger && mobileMenu){
    burger.addEventListener('click', () => {
      const open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', !open);
      if(open){
        mobileMenu.style.display = 'none';
      } else {
        mobileMenu.style.display = 'block';
      }
    });
  }

  // modal open/close
  document.querySelectorAll('[data-open-modal]').forEach(btn=>{
    btn.addEventListener('click', e=>{
      const id = e.currentTarget.dataset.openModal;
      const modal = document.getElementById(id);
      modal?.classList.add('open');
      modal?.setAttribute('aria-hidden','false');
    });
  });
  document.querySelectorAll('.modal .close-btn').forEach(btn=>{
    btn.addEventListener('click', e=>{
      e.currentTarget.closest('.modal')?.classList.remove('open');
    });
  });
  document.querySelectorAll('.modal').forEach(modal=>{
    modal.addEventListener('click', e=>{
      if(e.target === modal) modal.classList.remove('open');
    });
  });

  // toast
  function showToast(message, timeout = 3500){
    let wrap = document.querySelector('.toast-wrap');
    if(!wrap){
      wrap = document.createElement('div'); wrap.className='toast-wrap';
      document.body.appendChild(wrap);
    }
    const t = document.createElement('div'); t.className='toast'; t.textContent = message;
    wrap.appendChild(t);
    setTimeout(()=> t.classList.add('hide'), timeout-300);
    setTimeout(()=> t.remove(), timeout);
  }

  // form simple simulation
  const form = document.getElementById('cadastroForm');
  if(form){
    form.addEventListener('submit', function(ev){
      ev.preventDefault();
      if(!form.checkValidity()){
        alert('Por favor, corrija os campos inválidos.');
        return;
      }
      showToast('Cadastro enviado (simulação). Obrigado!');
      form.reset();
    });
  }
});
