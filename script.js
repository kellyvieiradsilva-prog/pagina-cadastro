const form = document.querySelector('form');
form.addEventListener('submit', (e) => {
  e.preventDefault(); // impede que a página recarregue
  const name = form.querySelector('input[type="text"]').value;
  alert(`Bem-vindo(a), ${name}!  Seu cadastro foi realizado com sucesso!`);
});



