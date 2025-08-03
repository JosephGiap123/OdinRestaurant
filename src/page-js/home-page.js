import createElem from './helperFunc.js';

export default function loadHome(){
	const content = document.querySelector('#content');

	content.innerHTML = '';
	
	const homeBody = content.appendChild(document.createElement("div"));
	homeBody.classList.add("home-body");

	const homeTitle = homeBody.appendChild(document.createElement("p"));

	homeTitle.classList.add("home-title");
	homeTitle.textContent = "WELCOME TO THE RICE OF ASIA";

	homeBody.appendChild(createCard("#1 Rice Shop!","Greatest rice shop in the area!"));	
	homeBody.appendChild(createCard("#1 Rated Food","Food rated #1 on Gelp!"));	
	homeBody.appendChild(createCard("#1 Rated Affordability","Rated 5 stars in affordability on BaceFook!"));	

}

function createCard(title, text){
	const card = document.createElement("div");
	card.classList.add("card");
	card.textContent = title;

	const p = card.appendChild(document.createElement("p"));
	p.textContent = text;
	return card;
}