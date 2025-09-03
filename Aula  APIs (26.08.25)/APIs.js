const loadCatBtn = document.getElementById('loadCatBtn');
const catImage = document.getElementById('catImage');

loadCatBtn.addEventListener('click', () => {
  fetch('https://api.thecatapi.com/v1/images/search', {
    headers: {
      'x-api-key': 'DEMO-API-KEY', // Substitua com sua chave da API
    }
  })
  .then(response => response.json())
  .then(data => {
    const imageUrl = data[0].url;
    catImage.src = imageUrl;
    catImage.alt = 'Imagem de um gato';
  })
  .catch(error => {
    console.error('Erro ao carregar a imagem do gato:', error);
  });
});
