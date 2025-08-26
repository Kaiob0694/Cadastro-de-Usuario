const form = document.getElementById('cadastroForm');
const campos = ["nome", "email", "cep", "logradouro", "bairro", "cidade", "uf"];
const limparBtn = document.getElementById('limpar');

// Carregar dados salvos do localStorage
window.onload = () => {
  campos.forEach(campo => {
    if(localStorage.getItem(campo)) {
      document.getElementById(campo).value = localStorage.getItem(campo);
    }
  });
};

// Buscar endereço pelo CEP (ViaCEP)
document.getElementById('cep').addEventListener('blur', async () => {
  let cep = document.getElementById('cep').value.replace(/\D/g, '');
  if(cep.length === 8){
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await response.json();
      if(!data.erro){
        document.getElementById('logradouro').value = data.logradouro;
        document.getElementById('bairro').value = data.bairro;
        document.getElementById('cidade').value = data.localidade;
        document.getElementById('uf').value = data.uf;
      } else {
        alert("CEP não encontrado!");
      }
    } catch (e) {
      alert("Erro ao buscar o CEP");
    }
  }
});

// Salvar dados no localStorage
form.addEventListener('submit', (e) => {
  e.preventDefault();
  campos.forEach(campo => {
    localStorage.setItem(campo, document.getElementById(campo).value);
  });
  alert("Cadastro salvo com sucesso!");
});

// Limpar dados
limparBtn.addEventListener('click', () => {
  campos.forEach(campo => {
    document.getElementById(campo).value = "";
    localStorage.removeItem(campo);
  });
  alert("Cadastro limpo!");
});
