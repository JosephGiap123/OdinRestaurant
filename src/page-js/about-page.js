import createElem from './helperFunc.js';

export default function loadAbout(){
	const content = document.querySelector('#content'); 
	content.innerHTML = '';

	const aboutBody = content.appendChild(createElem("div", ["about-body"], ""));

	aboutBody.appendChild(createElem("p", ["about-title"], "About Us"));

	aboutBody.appendChild(createElem("p", ["about-us-text"], "We are a small restaurant located in Houston!"));

	aboutBody.appendChild(createElem("p", ["about-us-text"], "	Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam, nesciunt repellendus asperiores, porro voluptatum architecto obcaecati nostrum, inventore incidunt exercitationem animi ab placeat explicabo! Iusto maiores, consequatur excepturi quidem earum adipisci animi? Saepe iusto ab quidem rem itaque harum ratione, maxime ad eius inventore obcaecati. Quis laudantium quas molestias fuga!"));
}