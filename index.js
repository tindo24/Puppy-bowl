// == create constants ==

//const { useLayoutEffect } = require("react");

const BASE = "https://fsa-puppy-bowl.herokuapp.com/api";
const COHORT = "/2803-PUPPIES";
const RESOURCE = "/players";
const API = `${BASE}${COHORT}${RESOURCE}`;

let puppies = [];
let selectedPuppy;

async function getPuppies() {
  try {
    const response = await fetch(API);
    const result = await response.json();
    puppies = result.data.players;
    console.log(puppies);
  } catch (e) {
    console.error(e);
  }
}

getPuppies();

/* get a single puppy from the API*/
async function getPuppy(id) {
  try {
    const response = await fetch(`${API}/${id}`);
    const result = await response.json();
    selectedPuppy = result.data.player;
    render();
    console.log(selectedPuppy);
  } catch (e) {
    console.error(e);
  }
}
getPuppy(35380);

/* Add new artist via API*/
async function addPuppy(puppy) {
  try {
    const res = await fetch(API, {
      method: "POST",
      body: JSON.stringify(puppy),
      headers: { "content-Type": "application/json" },
    });
    const json = await res.json();
    console.log(json.data.player);
    if (json.success) {
      getPuppy();
    }
  } catch (e) {
    console.error(e);
  }
}

/* remove puppy */
async function removePuppy(id) {
  try {
    const res = await fetch(`${API}/${id}`, {
      method: "DELETE",
    });
    console.log(res);
    if (res.status === 204) {
      selectedPuppy = null;
      getPuppy();
    }
  } catch (e) {
    console.error(e);
  }
}

// create components
/** Puppy names that shows details when clicked */
function PuppyListItem(puppy) {
  const $li = document.createElement("li");
  $li.innerHTML = `
    <a href="#selected">${puppy.name}</a>`;
  // TODO ADD EVENT LISTENER LATER
  $li.addEventListener("click", () => getPuppy(puppy.id));
  return $li;
}
/** getnames of all puppies  */
function PuppyList() {
  const $ul = document.createElement("ul");
  $ul.classList.add("lineup");

  const $puppies = puppies.map(PuppyListItem);
  $ul.replaceChildren(...$puppies);
  //console.log($ul);
  return $ul;
}

//PuppyList();

/** DETAILS ABOUT THE SELECTED PUPPY */
function PuppyDetails() {
  if (!selectedPuppy) {
    const $p = document.createElement("p");
    $p.textContent = " Please select a puppy to learn more";
    return $p;
  }
  const $puppy = document.createElement("section");
  $puppy.classList.add("puppy");
  $puppy.innerHTML = `
  <h3>${selectedPuppy.name} #${selectedPuppy.id}</h3>
  <figure>
    <img alt=${selectedPuppy.name} src=${selectedPuppy.imageUrl}/>
  </figure>
  <p> ${selectedPuppy.breed}</p> 
  <button>Remove Puppy </button>
  `; // breed replaced description in the select puppy api

  // TO DO : ADD EVENT LISTENER TO REMOVE PUPPY
  const $button = $puppy.querySelector("button");
  $button.addEventListener("click", function () {
    removePuppy(selectedPuppy.id);
  });
  return $puppy;
}
/* create a new puppy form */
function NewPuppyForm() {
  const $form = document.createElement("form");
  $form.innerHTML = `
    <label>
      Name
      <input name="name" required />
    </label>
    <label>
      Breed
      <input name="breed" required />
    </label>
    <label>
      Profile Picture
      <input name="imageUrl" required />
    </label>
    <button>Invite Puppy</button>
    `;
  // TODO: add event listener to invite artist
  $form.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = new FormData($form);
    addPuppy({
      name: data.get("name"),
      breed: data.get("breed"),
      imageUrl: data.get("imageUrl"),
    });
  });
  return $form;
}

//== render ==
function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1> PUPPY BOWL </h1>
    <main>
    <section>
    <h2> LINE UP <h2>
    <PuppyList></PuppyList>
    <h3>Invite New Puppy</h3>
    <NewPuppyForm></NewPuppyForm>
    </section>
    <section id="selected">
    <h2>Puppy Details </h2>
    <PuppyDetails></PuppyDetails>
    </section>
    </main>
    
    `;
  $app.querySelector("PuppyList").replaceWith(PuppyList());
  $app.querySelector("NewPuppyForm").replaceWith(NewPuppyForm());
  $app.querySelector("PuppyDetails").replaceWith(PuppyDetails());
}

async function init() {
  await getPuppies();
  render();
}

init();
