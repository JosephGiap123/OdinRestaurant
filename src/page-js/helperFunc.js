export default function createElem(type = "div", classArr = [], text = ""){
	const element = document.createElement(type);

	element.textContent = text;
	
	classArr.forEach((itemClass) => {
		element.classList.add(itemClass);
	});

	return element;
}