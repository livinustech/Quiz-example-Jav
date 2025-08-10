// https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png

const container = document.querySelector("#container");
const baseURL = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/'

for (let index = 1; index <= 100; index++) {

    // create a card box
    let cardBox = document.createElement('div');
    cardBox.classList.add("card-box");

    // Create an image tag
    let cardImg = document.createElement("img");
    cardImg.src = `${baseURL}${index}.png` // creating dynamic images

    //create another html tag
    let cardTitle = document.createElement("span");
    cardTitle.innerText = `No ${index}`;

    cardBox.appendChild(cardImg); // the Image
    cardBox.appendChild(cardTitle); // the span
    console.log(cardBox);
    container.appendChild(cardBox)
    
    // container.appendChild(cardBox);  // add to the container
    
}