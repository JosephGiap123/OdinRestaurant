import createElem from './helperFunc.js';

export default function loadHome(){
	const content = document.querySelector('#content');
	content.innerHTML = '';
	
	const homeBody = content.appendChild(createElem("div", ["home-body"]));

	const homeTitle = homeBody.appendChild(createElem("p", ["home-title"], "WELCOME TO THE RICE OF ASIA"));

	homeBody.appendChild(createCard("#1 Rice Shop!","Greatest rice shop in the area!"));	
	homeBody.appendChild(createCard("#1 Rated Food","Food rated #1 on Gelp!"));	
	homeBody.appendChild(createCard("#1 Rated Affordability","Rated 5 stars in affordability on BaceFook!"));	
}

function createCard(title, text){
	const card = createElem("div", ["card"], title);
	card.appendChild(createElem("p", [], text));
	return card;
}