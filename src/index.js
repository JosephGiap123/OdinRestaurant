import './styles/home-page.css';
import './styles/about-page.css';
import './styles/menu-page.css';
import './template.css';
import loadHome from './page-js/home-page.js';
import loadAbout from './page-js/about-page.js';
import loadMenu from './page-js/menu-page.js';

//button logic!

document.querySelectorAll("header button").forEach((button)=>{
	button.addEventListener('click', (event)=>{
		const callingButton = event.target;
		if(callingButton.classList.contains("selected")) return;
		removeSelectedButtonClass();
		callingButton.classList.add("selected");
		const pageName = callingButton.textContent;
		loadPage(pageName);
	});
});

loadHome();

function loadPage(pageName){
	switch (pageName){
		default:
			console.error("ERROR, NOT VALID PAGE");
			break;
		case 'Home':
			loadHome();
			break;
		case 'Menu':
			loadMenu();
			break;
		case 'About':
			loadAbout();
			break;
	}
};

function removeSelectedButtonClass(){
	document.querySelectorAll(".selected").forEach((button)=>{
		button.classList.remove("selected");
	});
}