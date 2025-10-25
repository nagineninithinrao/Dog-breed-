const options = document.querySelector("#breeds");
let button = document.getElementById("btn");
let img1 = document.getElementById("result");
let more = document.getElementById("more");
more.style.display = "none";
let head = document.getElementById("heading");
let sel = document.getElementById("choose");
let refresh = document.getElementById("ref");
let restarting = document.getElementById("res");
refresh.style.display = "none";

let div = "";
let selection;
async function companion() {
  let response = await fetch("https://dog.ceo/api/breeds/list/all");
  let data = await response.json();
  const breedsObj = data.message;
  for (let breed in breedsObj) {
    const option = document.createElement("option");
    option.classList = "option";
    option.value = breed;
    option.textContent = breed.charAt(0).toUpperCase() + breed.slice(1);
    options.append(option);
  }
}
companion();
async function getBreedImage() {
  const breed = options.value;
  if (!breed) {
    alert("Please select a breed.");
    return;
  }
  sel.style.display = "none";
  options.style.display = "none";
  head.innerHTML = `<h2 style="color:white;">hey Iam ${breed} </h2>`;
  const response = await fetch(`https://dog.ceo/api/breed/${breed}/images`);
  const data = await response.json();

  img1.innerHTML = `<div style="background-color:#8f8987;
    border: 2px solid whitesmoke;
    box-shadow: 0 0 10px whitesmoke; padding: auto; margin: 2px;"><img src="${data.message[0]}" alt="${breed}" width="300px" height="300px"></div>`;
  button.style.display = "none";
  more.style.display = "";
}
button.addEventListener("click", getBreedImage);
async function getMoreImage() {
  const breed = options.value;
  const response = await fetch(
    `https://dog.ceo/api/breed/${breed}/images/random/5`
  );
  const data = await response.json();

  img1.innerHTML = `<div style="display: flex;flex-wrap:wrap;gap: 5px; padding-auto; margin: 2px 10px; transform: scale(1.1); transition: 0.5s;"><div style="background-color:#8f8987;
    border: 2px solid whitesmoke;
    box-shadow: 0 0 10px whitesmoke; padding: auto; margin: 2px;"><img src="${data.message[1]}" alt="${breed}" width="200px" height="200px"></div>
  <div style="background-color:#8f8987;
    border: 2px solid whitesmoke;
    box-shadow: 0 0 10px whitesmoke; padding: auto; margin: 2px;"><img src="${data.message[2]}" alt="${breed}" width=200px height=200px></div><div style="background-color:#8f8987;
    border: 2px solid whitesmoke;
    box-shadow: 0 0 10px whitesmoke; padding: auto; margin: 2px;"><img src="${data.message[3]}" alt="${breed}" width=200px height=200px></div>
    <div style="background-color:#8f8987;
    border: 2px solid whitesmoke;
    box-shadow: 0 0 10px whitesmoke; padding: auto; margin: 2px;"><img src="${data.message[4]}" alt="${breed}" width=200px height=200px></div>
    <div style="background-color:#8f8987;
    border: 2px solid whitesmoke;
    box-shadow: 0 0 10px whitesmoke; padding: auto; margin: 2px;"><img src="${data.message[5]}" alt="${breed}" width=200px height=200px></div></div></div>`;
  more.style.display = "none";
  refresh.style.display = "";
}

function defaultpage() {
  head.innerHTML = `<h2>Find your companion here! </h2>`;
  img1.innerHTML = "";
  options.style.display = "";
  sel.style.display = "";
  button.style.display = "";
  refresh.style.display = "none";
}

more.addEventListener("click", getMoreImage);
restarting.addEventListener("click", defaultpage);
