export default function loadHome(){
	const content = document.querySelector('#content');

	content.innerHTML = `<div class="home-body">
			<div class="home-title">WELCOME TO THE RICE OF ASIA</div>
			<div class="card">
				#1 Rice Shop!
				<p>Greatest rice shop in the area!</p>
			</div>
			<div class="card">
				Delicious!
				<p>Food rated #1 on Gelp!</p>
			</div>
			<div class="card">
				Cheap!
				<p>Rated 5 stars in affordability on BaceBook!</p>
			</div>
		</div>`;
}