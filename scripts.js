

const key = "832dcaa6fef7e1968e2b0d34990ae0dc"


function inScreen(dados){
    document.querySelector(".city").innerHTML = "Temperatura em: " + dados.name
    document.querySelector(".temp").innerHTML = Math.floor(dados.main.temp) + "°C"
    document.querySelector(".text-prevision").innerHTML = dados.weather[0].description
    document.querySelector(".umidade").innerHTML = "Umidade: " + dados.main.humidity +"%"
    document.querySelector(".icone-info-tempo").src = `https://openweathermap.org/img/wn/${dados.weather[0].icon}.png`
    
}


async function buscarCity (city){               //função ASYNC serve para avisar que iremos buscar um servidor de dados

    const dados = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&lang=pt_br&units=metric`).then(response => response.json())
    // quatro funções novas: 
    // AWAIT - ao usar um servidor, pedimos para a leitura do js esperar chegar a informação de servidor.
    // FETCH - Para pedir a informação do servidor utilizamos o fetch, colodando o link da API dentro de crases, para puxar as variaveis dentro da API
    // THEN - encadeia nossa função assincrona assim que a função é concluida
    // JSON - um formato para estruturar e transmitir dados de forma legível por humanos e máquinas.

    inScreen(dados)
}

function clickBotton(){
    const city = document.querySelector(".input-city").value

    buscarCity (city)
}

