const inputText = document.querySelector('#palavra')
const resultado = document.querySelector('#result')

const verificadorPalindromo = () => {
    let palavraInvertida = ''

    const palavraOriginal = inputText.value
    console.log(palavraOriginal)
    
    //invertendo a palavra

    for(let i = palavraOriginal.length - 1; i >= 0; i--){
        palavraInvertida += palavraOriginal[i]
    }

    if(palavraOriginal === palavraInvertida){
        resultado.textContent = `${palavraOriginal} é um palindromo.`
    }else{
        resultado.textContent = `${palavraOriginal} não é um palindromo.`
    }

}