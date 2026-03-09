const acidLemonItem = document.getElementById("acidLemonItem");
const acidBicarbonateItem = document.getElementById("acidBicarbonateItem");
const acidDropZone = document.getElementById("acidDropZone");
const acidCabbageImage = document.getElementById("acidCabbageImage");
const acidGuideTop = document.getElementById("acidGuideTop");
const acidInstruction = document.getElementById("acidInstruction");
const acidPhaseLabel = document.getElementById("acidPhaseLabel");
const acidDropHint = document.getElementById("acidDropHint");
const acidPrimaryResult = document.getElementById("acidPrimaryResult");
const acidSecondaryResult = document.getElementById("acidSecondaryResult");
const acidExplanationText = document.getElementById("acidExplanationText");
const acidResetBtn = document.getElementById("acidResetBtn");

let acidPhase = 1;

const ASSETS = {
	repollo: "image/repollo.png",
	rosado: "image/rosado.png",
	azul: "image/azul.png"
};

function markItemUsed(item) {
	item.classList.add("acid-story-item--used");
	item.setAttribute("draggable", "false");
}

function allowItem(item) {
	item.classList.remove("acid-story-item--used");
	item.setAttribute("draggable", "true");
}

function resetAcidBaseStory() {
	acidPhase = 1;
	acidCabbageImage.src = ASSETS.repollo;
	acidCabbageImage.alt = "Vaso con repollo morado";

	allowItem(acidLemonItem);
	allowItem(acidBicarbonateItem);
	acidBicarbonateItem.classList.add("hidden");

	acidGuideTop.textContent = "El repollo morado sirve como indicador natural de pH: en acido se vuelve rosado y en base cambia hacia azul. El limon aporta acido citrico y el bicarbonato aporta una base.";
	acidInstruction.textContent = "Primero observa los materiales: repollo (indicador), limon (acido) y bicarbonato (base).";
	acidPhaseLabel.innerHTML = "<strong>Fase 1:</strong> ¡Robemos el Limón! Los limones tienen Ácido Cítrico. Arrástralo al vaso para ver qué pasa.";
	acidDropHint.textContent = "Suelta aqui el limon para iniciar el cambio de color.";
	acidPrimaryResult.textContent = "Estado: vaso de repollo en color original.";
	acidSecondaryResult.textContent = "pH estimado actual: cercano a neutro.";
	acidExplanationText.textContent = "El juego se activa en dos fases: primero agrega acido (limon) para bajar el pH, luego agrega base (bicarbonato) para subirlo.";
	acidDropZone.classList.remove("acid-story-dropzone--ready");
}

function handlePhaseOne() {
	acidPhase = 2;
	acidCabbageImage.src = ASSETS.rosado;
	acidCabbageImage.alt = "Vaso rosado por medio acido";
	markItemUsed(acidLemonItem);
	acidBicarbonateItem.classList.remove("hidden");

	acidGuideTop.textContent = "Excelente: al agregar limon, el acido citrico aporto H+ y el pH del medio bajo. Por eso el indicador de repollo cambio a rosado, que representa un ambiente acido.";
	acidInstruction.textContent = "Ahora sigue la fase 2: agrega bicarbonato para subir el pH y observar el cambio hacia base.";
	acidPhaseLabel.innerHTML = "<strong>Fase 2:</strong> arrastra el bicarbonato al vaso rosado para ver como cambia cuando sube el pH.";
	acidDropHint.textContent = "Ahora suelta aqui el bicarbonato.";
	acidPrimaryResult.textContent = "Estado: el vaso cambio a rosado (medio acido).";
	acidSecondaryResult.textContent = "pH estimado actual: bajo, menor que 7.";
	acidExplanationText.textContent = "El limon contiene acido citrico. Al disolverse, aumenta la concentracion de H+ y por eso el indicador natural cambia a rosado.";
	acidDropZone.classList.add("acid-story-dropzone--ready");
}

function handlePhaseTwo() {
	acidPhase = 3;
	acidCabbageImage.src = ASSETS.azul;
	acidCabbageImage.alt = "Vaso azul por medio basico";
	markItemUsed(acidBicarbonateItem);

	acidGuideTop.textContent = "Muy bien: el bicarbonato actuo como base, consumio parte de la acidez y el pH subio. El indicador paso de rosado a azul, lo que muestra un medio mas basico.";
	acidInstruction.textContent = "Juego completado: observaste como el indicador cambia por el descenso y luego aumento del pH.";
	acidPhaseLabel.innerHTML = "<strong>Completado:</strong> primero acido (rosado), luego base (azul).";
	acidDropHint.textContent = "Puedes reiniciar para repetir las dos fases.";
	acidPrimaryResult.textContent = "Estado: el vaso cambio a azul (medio basico).";
	acidSecondaryResult.textContent = "pH estimado actual: subio, mayor que 7.";
	acidExplanationText.textContent = "El bicarbonato neutraliza parte del acido y desplaza el equilibrio hacia un medio menos acido. Al subir el pH, el indicador de repollo vira a azul.";
	acidDropZone.classList.remove("acid-story-dropzone--ready");
}

function handleWrongDrop(item) {
	if (acidPhase === 1 && item === "bicarbonato") {
		acidGuideTop.textContent = "Vamos en orden: primero usa el limon para llevar el indicador a fase acida (rosado).";
		return;
	}
	if (acidPhase === 2 && item === "limon") {
		acidGuideTop.textContent = "El limon ya cumplio su funcion acida. Ahora toca el bicarbonato para elevar el pH.";
	}
}

function onItemDragStart(event) {
	event.dataTransfer.setData("text/plain", event.target.id);
}

function onDropZoneDragOver(event) {
	event.preventDefault();
}

function onDropZoneDrop(event) {
	event.preventDefault();
	const itemId = event.dataTransfer.getData("text/plain");

	if (itemId === "acidLemonItem") {
		if (acidPhase === 1) {
			handlePhaseOne();
			return;
		}
		handleWrongDrop("limon");
		return;
	}

	if (itemId === "acidBicarbonateItem") {
		if (acidPhase === 2) {
			handlePhaseTwo();
			return;
		}
		handleWrongDrop("bicarbonato");
	}
}

if (acidLemonItem && acidBicarbonateItem && acidDropZone) {
	acidLemonItem.addEventListener("dragstart", onItemDragStart);
	acidBicarbonateItem.addEventListener("dragstart", onItemDragStart);
	acidDropZone.addEventListener("dragover", onDropZoneDragOver);
	acidDropZone.addEventListener("drop", onDropZoneDrop);
	acidResetBtn.addEventListener("click", resetAcidBaseStory);
	resetAcidBaseStory();
}
