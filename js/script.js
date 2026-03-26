//CONSUMIR API DO POKEMON
//Fetch -> API NATIVA UTILIZADA PARA FAZER REQUISIÇÕES HTTP
//Fetch -> É baseado em Promises, utilizamos o método .then() para lidar com o resultado

// const response = fetch("https://pokeapi.co/api/v2/pokemon")
// .then((res) => res.json())
// .then((data) => console.log(data))
// .catch((error) => console.log(error))

// console.log(response)

//Selecionando elemento IMG, aonde será colocado a iamgem do pokemon
const pokemonImage = document.querySelector(".pokemonImage")
//Selecionando elemento SPAN, aonde será colocado o numero do pokemon
const pokemonNumber = document.getElementsByClassName("pokemonNumber")[0];
//Selecionando elemento SPAN, aonde será colocado o nome do pokemon
const pokemonName = document.getElementsByClassName("pokemonName")[0];
const form = document.querySelector(".form");
const input = document.querySelector(".inputSearch");
const btnPrev = document.getElementsByClassName("btnPrev")[0];
const btnNext = document.getElementsByClassName("btnNext")[0];

//Variavel auxiliadora que vai guarda o Pokemon
let pokemon = 1;

const renderPokemon = async (pokemonAtual) => {
    //Limpa o número do pokemon
    pokemonNumber.innerHTML =""

    //Enquanto busca os dados na API, mostra carregando
    pokemonName.innerHTML = "Carregando..."

    const data = await fetchPokemon(pokemonAtual)
    console.log(data)

    if(data){
        if(data["sprites"]["versions"]["generation-v"]["black-white"]["animated"]["front_default"]){
            pokemonImage.style.display = "block";
            pokemonImage.src = data["sprites"]["versions"]["generation-v"]["black-white"]["animated"]["front_default"]
        }else if (data["sprites"]["versions"]["generation-v"]["black-white"]["front_default"]){
            pokemonImage.style.display = "block";
            pokemonImage.src = data["sprites"]["versions"]["generation-v"]["black-white"]["front_default"]
        }else{
            pokemonImage.style.display = "none";
        }

        pokemonImage.style.display = "block";

        pokemonNumber.innerHTML = data.id;
        
        pokemonName.innerHTML = data.name;

        pokemon = data.id

        input.value = ""
    }else{
            pokemonImage.style.display = "none"
            pokemonNumber.innerHTML = "";
            pokemonName.innerHTML = "Não encontrado!"
            input.value = ""
        }
}


//async / await
//async -> Tora a função assincrona
//await -> Espera até a resposta chegar ou Espere até essa requisição terminar
//Então no AWAIT o código pausa até chegar algum Resultado

async function fetchPokemon(pokemon) {
    try{
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);
        if(res.status === 200){
            const data = res.json();
            return data;
        }

    }catch(error){
        console.log(error)
    }
}

form.addEventListener("submit", (event) =>{
    event.preventDefault();

    renderPokemon(input.value.toLowerCase());
})

btnPrev.addEventListener("click", () =>{
    if(pokemon > 1){
        pokemon -= 1

        renderPokemon(pokemon)
    }
    
})

btnNext.addEventListener("click", () =>{
    let pokemonAtual = pokemon + 1

    pokemon = pokemonAtual
    renderPokemon(pokemonAtual)
    
    
})
renderPokemon(pokemon)
