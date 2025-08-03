import createElem from './helperFunc.js';
import ComTamImage from '../assets/comtam.jpg';
import rice2Image from '../assets/rice2.jpg';
import rice3Image from '../assets/rice3.jpg';
import rice4Image from '../assets/rice4.jpg';


export default function loadMenu(){
	const content = document.querySelector('#content'); 
	content.innerHTML = '';

	const menuBody = content.appendChild(createElem("div", ["menu-body"], ""));

	menuBody.appendChild(createElem("p", ["menu-title"], "MENU"));

	menuBody.appendChild(createImageCard("Com Tam", 12.00, ComTamImage));
	menuBody.appendChild(createImageCard("Com Tam", 12.00, rice2Image));
	menuBody.appendChild(createImageCard("Com Tam", 12.00, rice3Image));
	menuBody.appendChild(createImageCard("Com Tam", 12.00, rice4Image));
		
}

function createImageCard(foodName = "", foodPrice = 0.00, foodIMGLink){

	const container = createElem("div", ["menu-item"]);

	container.appendChild(createElem("p", ["item-name"], foodName));

	container.appendChild(createElem("p", ["price"], `${foodPrice.toFixed(2)}`));

	const foodIMG = container.appendChild(createElem("img", ["food-img"], ""));

	foodIMG.src = foodIMGLink;
	console.log(container);
	return container;
}