import createElem from './helperFunc.js';

export default function loadMenu(){
	const content = document.querySelector('#content'); 
	content.innerHTML = '';

	const menuBody = content.appendChild(createElem("div", ["menu-body"], ""));

	menuBody.appendChild(createElem("p", ["menu-title"], "MENU"));
}

function createImageCard(){

	return;
}