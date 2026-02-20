const pokemon = [
  { id: 4, name: "Charmander", type: "fire", EXP: 62 },
  { id: 7, name: "Squirtle", type: "water", EXP: 63 },
  { id: 11, name: "Metapod", type: "bug", EXP: 72 },
  { id: 12, name: "Butterfree", type: "flying", EXP: 178 },
  { id: 25, name: "Pikachu", type: "electric", EXP: 112 },
  { id: 39, name: "Jigglypuff", type: "normal", EXP: 95 },
  { id: 94, name: "Gengar", type: "poison", EXP: 225 },
  { id: 133, name: "Eevee", type: "normal", EXP: 65 },
];

// buildTable(pokemon);

// function buildTable(data) {
//   let table = document.getElementById("oneCard");

//   for (let i = 0; i < data.length; i++) {
//     let card = `<tr>
//             <td>${data[i].id}</td>
//             <td>${data[i].name}</td>
//             <td>${data[i].type}</td>
//             <td>${data[i].EXP}</td>
//         </tr>`;

//     table.innerHTML += card;
//   }
// }
const card = document.getElementById("cards");
const button = document.getElementById("catchPokemon");

function pokecards(data) {
  //   const card = document.getElementById("cards");

  for (i = 0; i < data.length; i++) {
    let title = `<h2 id=${data[i].name}>${data[i].name}</h2>`;
    let image = `<img src='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${data[i].id}.png' id=${data[i].name}>`;
    let body = `<p id=${data[i].name}>${data[i].type}</p>`;
    let base_experience = `<p id=${data[i].name}>${data[i].EXP}</p>`;

    card.innerHTML += title;
    card.innerHTML += image;
    card.innerHTML += body;
    card.innerHTML += base_experience;
  }
}

pokecards(pokemon);
