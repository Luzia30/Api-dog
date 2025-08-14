const apiKey = "live_d3zGtq0MaWhZaluRihYJno03xchyJXZ6k3iLEnU0PBd4VqvsHsR9vDaWubZn2Nlt";
const btnDog = document.getElementById("btnDog");
const dogImage = document.getElementById("dogImage");
const breedName = document.getElementById("breedName");
const breedTemperament = document.getElementById("breedTemperament");

btnDog.addEventListener("click", async () => {
    try {
        const response = await fetch("https://api.thedogapi.com/v1/images/search", {
            headers: {
                "x-api-key": apiKey
            }
        });
        const data = await response.json();
        const dog = data[0];

        dogImage.src = dog.url;

        if (dog.breeds && dog.breeds.length > 0) {
            breedName.textContent = `Raça: ${dog.breeds[0].name}`;
            breedTemperament.textContent = `Temperamento: ${dog.breeds[0].temperament}`;
        } else {
            breedName.textContent = "Raça: Não informada";
            breedTemperament.textContent = "";
        }
    } catch (error) {
        console.error("Erro ao buscar cachorro:", error);
    }
});

