async function trocarFoto() {

    const resposta = await fetch('https://dog.ceo/api/breeds/image/random')

    const imagem = document.getElementById("Avatar")

    if(resposta.status == 200){

        const objeto = await resposta.json()
        imagem.src = objeto.message
    }
    
}