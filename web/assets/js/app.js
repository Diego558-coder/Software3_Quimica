const home = document.getElementById("home");
const gamesContainer = document.getElementById("games");
const screens = document.querySelectorAll(".game-screen");
const openButtons = document.querySelectorAll(".open-game");
const backButton = document.getElementById("backHome");
const quizButtons = document.querySelectorAll(".check-quiz");
const guide1 = document.getElementById("guide1");
const guide2 = document.getElementById("guide2");
const guide3 = document.getElementById("guide3");
const guide4 = document.getElementById("guide4");
const guide5 = document.getElementById("guide5");
const guide6 = document.getElementById("guide6");

const gameConcepts = {
	game1: {
		title: "Conceptos clave antes de jugar",
		points: [
			"Oxidación: una sustancia pierde electrones.",
			"Reducción: una sustancia gana electrones.",
			"En la manzana, el contacto con oxígeno acelera reacciones que oscurecen la pulpa.",
			"La evaluación se habilita cuando completes la mecánica del juego."
		]
	},
	game2: {
		title: "Conceptos clave antes de jugar",
		points: [
			"Combinación: reactivos se transforman en productos nuevos por efecto del calor.",
			"El control de temperatura determina si se forma caramelo o se quema.",
			"Calor insuficiente: no hay transformación completa; calor excesivo: degradación.",
			"La evaluación se habilita después de ganar la mecánica."
		]
	},
	game3: {
		title: "Conceptos clave antes de jugar",
		points: [
			"Descomposición: una sustancia se transforma en compuestos más simples.",
			"El calor acelera cambios químicos y biológicos en la leche.",
			"Mayor temperatura suele aumentar la velocidad de deterioro.",
			"La evaluación se habilita al completar el proceso de descomposición."
		]
	},
	game4: {
		title: "Conceptos clave antes de jugar",
		points: [
			"Desplazamiento simple/redox: un material más reactivo puede transferir electrones.",
			"En agua, el contacto entre metales facilita el intercambio iónico/electrónico.",
			"Frotar aumenta el contacto superficial y acelera el proceso.",
			"La evaluación se habilita cuando limpies la cadena en la simulación."
		]
	},
	game5: {
		title: "Conceptos clave antes de jugar",
		points: [
			"Doble sustitución/intercambio iónico: especies en solución cambian parejas iónicas.",
			"La leche contiene proteínas que pueden desestabilizarse con un reactivo ácido.",
			"El limón aporta H+ y favorece la formación de grumos (precipitado/cuajada).",
			"La evaluación se habilita cuando completes mezcla y adición de limón."
		]
	},
	game6: {
		title: "Conceptos clave antes de jugar",
		points: [
			"pH mide acidez/basicidad: menor a 7 es ácido, mayor a 7 es base.",
			"El repollo morado es un indicador: rosado en ácido y azul en base.",
			"Limón aporta ácido cítrico (baja pH); bicarbonato actúa como base (sube pH).",
			"La evaluación se habilita cuando completes las dos fases del cambio de color."
		]
	}
};

function ensureConceptIntro(screen, gameId) {
	if (!screen || screen.querySelector(".concept-intro")) {
		return;
	}

	const concept = gameConcepts[gameId];
	if (!concept) {
		return;
	}

	const conceptBlock = document.createElement("section");
	conceptBlock.className = "concept-intro";

	const title = document.createElement("h3");
	title.textContent = concept.title;
	conceptBlock.appendChild(title);

	const prompt = document.createElement("p");
	prompt.className = "concept-intro__prompt";
	prompt.textContent = "Lee estos conceptos antes de iniciar la mecánica del juego.";
	conceptBlock.appendChild(prompt);

	const readButton = document.createElement("button");
	readButton.type = "button";
	readButton.className = "concept-intro__read";
	readButton.textContent = "Leer antes de empezar";
	conceptBlock.appendChild(readButton);

	const list = document.createElement("ul");
	list.className = "concept-intro__list hidden";
	concept.points.forEach((point) => {
		const item = document.createElement("li");
		item.textContent = point;
		list.appendChild(item);
	});
	conceptBlock.appendChild(list);

	const startButton = document.createElement("button");
	startButton.type = "button";
	startButton.className = "concept-intro__start hidden";
	startButton.textContent = "Ya entendí, empezar juego";
	startButton.addEventListener("click", () => {
		screen.classList.remove("game-locked");
	});
	conceptBlock.appendChild(startButton);

	readButton.addEventListener("click", () => {
		list.classList.remove("hidden");
		startButton.classList.remove("hidden");
		readButton.classList.add("hidden");
	});

	const heading = screen.querySelector("h2");
	if (heading) {
		heading.insertAdjacentElement("afterend", conceptBlock);
	} else {
		screen.prepend(conceptBlock);
	}
}

function resetConceptIntroState(screen) {
	if (!screen) {
		return;
	}

	const conceptBlock = screen.querySelector(".concept-intro");
	if (!conceptBlock) {
		return;
	}

	const list = conceptBlock.querySelector(".concept-intro__list");
	const startButton = conceptBlock.querySelector(".concept-intro__start");
	const readButton = conceptBlock.querySelector(".concept-intro__read");

	if (list) {
		list.classList.add("hidden");
	}
	if (startButton) {
		startButton.classList.add("hidden");
	}
	if (readButton) {
		readButton.classList.remove("hidden");
	}
}

function lockGameForConcepts(gameId) {
	const screen = document.getElementById(gameId);
	if (!screen) {
		return;
	}
	ensureConceptIntro(screen, gameId);
	resetConceptIntroState(screen);
	screen.classList.add("game-locked");
}

document.querySelectorAll("img").forEach((img) => {
	const allowDrag = img.dataset.allowDrag === "true";
	if (allowDrag) {
		img.setAttribute("draggable", "true");
		return;
	}
	img.setAttribute("draggable", "false");
	img.addEventListener("dragstart", (event) => {
		event.preventDefault();
	});
});

const guideInitialTexts = {
	game1: "Soy tu guía: parte la manzana y te explico cómo ocurre la oxidación y reducción paso a paso.",
	game2: "Instrucción: calienta hasta que aparezca sarten_caramelo y retira la vela en ese momento para ganar. Luego ve abajo para leer la explicación completa.",
	game3: "Instrucción: arrastra el sol cerca de la leche para calentarla. Cuando se dañe, baja para leer la explicación completa y luego responde la evaluación.",
	game4: "Instrucción: mete cadena y aluminio en la tina (el agua ayuda al intercambio iónico), luego frótalos para limpiar la cadena.",
	game5: "La leche parece solo un líquido, pero tiene proteínas invisibles. Para separarlas, necesitamos provocar un intercambio de iones (Doble Sustitución).",
	game6: "El repollo morado sirve como indicador natural de pH: en ácido se vuelve rosado y en base cambia hacia azul. El limón aporta ácido cítrico y el bicarbonato aporta una base."
};

function showGame(gameId) {
	home.classList.add("hidden");
	gamesContainer.classList.remove("hidden");
	screens.forEach((screen) => screen.classList.add("hidden"));
	resetGuideText(gameId);
	const target = document.getElementById(gameId);
	if (target) {
		target.classList.remove("hidden");
	}
	if (gameId === "game1") {
		resetGame1();
	}
	if (gameId === "game2") {
		resetGame2();
	}
	if (gameId === "game3") {
		resetGame3();
	}
	if (gameId === "game4") {
		resetGame4();
	}
	if (gameId === "game5") {
		resetGame5();
	}
	if (gameId === "game6") {
		resetGame6();
	}
}

function resetGuideText(gameId) {
	if (gameId === "game1" && guide1) {
		guide1.textContent = guideInitialTexts.game1;
	}
	if (gameId === "game2" && guide2) {
		guide2.textContent = guideInitialTexts.game2;
	}
	if (gameId === "game3" && guide3) {
		guide3.textContent = guideInitialTexts.game3;
	}
	if (gameId === "game4" && guide4) {
		guide4.textContent = guideInitialTexts.game4;
	}
	if (gameId === "game5" && guide5) {
		guide5.textContent = guideInitialTexts.game5;
	}
	if (gameId === "game6" && guide6) {
		guide6.textContent = guideInitialTexts.game6;
	}
}

function goHome() {
	gamesContainer.classList.add("hidden");
	home.classList.remove("hidden");
	screens.forEach((screen) => screen.classList.add("hidden"));
}

function unlockQuiz(quizId) {
	// La evaluacion siempre esta visible.
}

const gameScores = {
	q1: 0,
	q2: 0,
	q3: 0,
	q4: 0,
	q5: 0,
	q6: 0
};

function updateGameScore(questionKey) {
	const gameNumber = questionKey.replace("q", "");
	const scoreElement = document.getElementById(`scoreGame${gameNumber}`);
	if (scoreElement) {
		scoreElement.textContent = `Puntaje: ${gameScores[questionKey]}`;
	}
}

function setGameScore(questionKey, isCorrect) {
	gameScores[questionKey] = isCorrect ? 5 : 0;
	updateGameScore(questionKey);
}

function resetGameScore(questionKey, resultId) {
	gameScores[questionKey] = 0;
	updateGameScore(questionKey);
	const result = document.getElementById(resultId);
	if (result) {
		result.textContent = "";
		result.classList.remove("ok");
		result.classList.remove("bad");
	}
}

openButtons.forEach((button) => {
	button.addEventListener("click", () => {
		showGame(button.dataset.game);
	});
});

backButton.addEventListener("click", goHome);

const appleNormalImg = document.getElementById("appleNormalImg");
const appleCutFreshImg = document.getElementById("appleCutFreshImg");
const appleCutOxidizedImg = document.getElementById("appleCutOxidizedImg");
const effectApple = document.getElementById("effectApple");

function resetGame1() {
	appleNormalImg.classList.remove("hidden");
	appleCutFreshImg.classList.add("hidden");
	appleCutOxidizedImg.classList.add("hidden");
	effectApple.textContent = "Efecto: La manzana está entera. Haz clic sobre ella para partirla.";
	resetGameScore("q1", "result1");
	if (guide1) {
		guide1.textContent = guideInitialTexts.game1;
	}
}

appleNormalImg.addEventListener("click", () => {
	appleNormalImg.classList.add("hidden");
	appleCutFreshImg.classList.remove("hidden");
	appleCutOxidizedImg.classList.add("hidden");
	effectApple.textContent = "Efecto: La manzana se partió y aún no se ha oxidado.";
	if (guide1) {
		guide1.textContent = "Historia: al partir la manzana, su interior toca el oxígeno y empieza la reacción redox.";
	}

	setTimeout(() => {
		appleCutFreshImg.classList.add("hidden");
		appleCutOxidizedImg.classList.remove("hidden");
		effectApple.textContent = "Efecto: Después de unos segundos, aparece la oxidación.";
		if (guide1) {
			guide1.textContent = "¡Completaste la mecánica! La pulpa se oxidó (pierde electrones) y el oxígeno se redujo (gana electrones). Ahora lee la información de abajo y luego realiza la evaluación.";
		}
		unlockQuiz("quiz1");
	}, 1800);
});

const combScene = document.getElementById("combScene");
const panBase = document.getElementById("panBase");
const panCaramel = document.getElementById("panCaramel");
const panBurned = document.getElementById("panBurned");
const candleMove = document.getElementById("candleMove");
const heatFill = document.getElementById("heatFill");
const heatText = document.getElementById("heatText");
const scoreGame2Text = document.getElementById("scoreGame2");
const effectCandle = document.getElementById("effectCandle");
const game2Lose = document.getElementById("game2Lose");
const game2Status = document.getElementById("game2Status");
const btnResetGame2 = document.getElementById("btnResetGame2");
let heatLevel = 0;
let scoreGame2 = 0;
let dragActive = false;
let dragOffsetX = 0;
let dragOffsetY = 0;
let heatLoopId = null;
let game2State = "base";
let wasHeatingPan = false;
let game2WonByAction = false;
let game2Passed = false;

function keepCandleInsideScene() {
	const sceneRect = combScene.getBoundingClientRect();
	const candleRect = candleMove.getBoundingClientRect();

	let nextLeft = parseFloat(candleMove.style.left || "8");
	let nextTop = parseFloat(candleMove.style.top || "65");

	const maxLeft = ((sceneRect.width - candleRect.width) / sceneRect.width) * 100;
	const maxTop = ((sceneRect.height - candleRect.height) / sceneRect.height) * 100;

	if (nextLeft < 0) nextLeft = 0;
	if (nextTop < 0) nextTop = 0;
	if (nextLeft > maxLeft) nextLeft = maxLeft;
	if (nextTop > maxTop) nextTop = maxTop;

	candleMove.style.left = `${nextLeft}%`;
	candleMove.style.top = `${nextTop}%`;
}

function isCandleHeatingPan() {
	const candleRect = candleMove.getBoundingClientRect();
	let activePan = panBase;
	if (!panCaramel.classList.contains("hidden")) {
		activePan = panCaramel;
	}
	if (!panBurned.classList.contains("hidden")) {
		activePan = panBurned;
	}
	const panRect = activePan.getBoundingClientRect();
	const candleCenterX = candleRect.left + candleRect.width / 2;
	const candleTopY = candleRect.top;

	const insideHorizontal = candleCenterX >= panRect.left + 12 && candleCenterX <= panRect.right - 12;
	const closeUnderPan = candleTopY <= panRect.bottom + 20 && candleTopY >= panRect.top + panRect.height * 0.35;

	return insideHorizontal && closeUnderPan;
}

function updateHeatUI() {
	if (heatFill) {
		heatFill.style.width = `${heatLevel}%`;
	}
	if (!heatText) {
		return;
	}
	if (game2State === "burned") {
		heatText.textContent = "Calor aplicado: 100% (contenido quemado)";
		return;
	}
	if (isCandleHeatingPan()) {
		heatText.textContent = `Calor aplicado: ${Math.round(heatLevel)}% (calentando)`;
		return;
	}
	heatText.textContent = `Calor aplicado: ${Math.round(heatLevel)}% (acerca la vela a la sartén)`;
}

function updateScoreGame2() {
	if (scoreGame2Text) {
		scoreGame2Text.textContent = `Puntaje: ${scoreGame2}`;
	}
}

function resetGame2() {
	heatLevel = 0;
	scoreGame2 = 0;
	game2State = "base";
	wasHeatingPan = false;
	game2WonByAction = false;
	game2Passed = false;
	panBase.classList.remove("hidden");
	panCaramel.classList.add("hidden");
	panBurned.classList.add("hidden");
	game2Lose.classList.add("hidden");
	game2Status.classList.add("hidden");
	game2Status.textContent = "";
	candleMove.style.left = "8%";
	candleMove.style.top = "65%";
	keepCandleInsideScene();
	effectCandle.textContent = "Efecto: Sartén con azúcar y agua, lista para calentar.";
	updateHeatUI();
	updateScoreGame2();
	resetGameScore("q2", "result2");
}

function updateGame2HeatLoop() {
	if (!heatLoopId) {
		heatLoopId = setInterval(() => {
			if (game2State === "burned" || game2State === "won") {
				updateHeatUI();
				return;
			}

			const heatingNow = isCandleHeatingPan();

			if (heatingNow) {
				heatLevel = Math.min(100, heatLevel + 1.8);
				effectCandle.textContent = "Efecto: La sartén está recibiendo calor.";
				if (guide2) {
					guide2.textContent = "Instrucción: cuando veas sarten_caramelo, retira la vela de inmediato para ganar. Luego ve abajo para leer la explicación.";
				}

				if (heatLevel > 55 && heatLevel < 72) {
					effectCandle.textContent = "Efecto: ¡Punto ideal cercano! Retira la vela ahora para ganar.";
				}
			} else {
				heatLevel = Math.max(0, heatLevel - 0.9);
			}

			if (wasHeatingPan && !heatingNow && game2State === "base") {
				if (heatLevel >= 45 && heatLevel <= 75) {
					panBase.classList.add("hidden");
					panBurned.classList.add("hidden");
					panCaramel.classList.remove("hidden");
					game2Lose.classList.add("hidden");
					effectCandle.textContent = "Efecto: ¡Ganaste! Quitaste la vela en el punto exacto y se formó caramelo.";
					if (guide2) {
						guide2.textContent = "¡Completaste la mecánica! Ahora lee la información de abajo y luego realiza la evaluación.";
					}
					unlockQuiz("quiz2");
					game2WonByAction = true;
					game2State = "won";
					heatLevel = 65;
				} else {
					panBase.classList.add("hidden");
					panCaramel.classList.add("hidden");
					panBurned.classList.remove("hidden");
					game2Lose.classList.remove("hidden");
					effectCandle.textContent = "Efecto: No retiraste la vela en el punto exacto. Se quemó y perdiste.";
					scoreGame2 = 0;
					updateScoreGame2();
					if (guide2) {
						guide2.textContent = "Perdiste: retiraste la vela fuera del punto de caramelo y se quemó. Reinicia e inténtalo otra vez.";
					}
					heatLevel = 100;
					game2State = "burned";
					game2WonByAction = false;
				}
			}

			if (heatLevel > 90 && game2State === "base") {
				panBase.classList.add("hidden");
				panCaramel.classList.add("hidden");
				panBurned.classList.remove("hidden");
				game2Lose.classList.remove("hidden");
				effectCandle.textContent = "Efecto: Exceso extremo de calor. El contenido se quemó y perdiste.";
				scoreGame2 = 0;
				updateScoreGame2();
				if (guide2) {
					guide2.textContent = "Perdiste: superaste demasiado el calor y se carbonizó. Reinicia para intentarlo otra vez.";
				}
				heatLevel = 100;
				game2State = "burned";
				game2WonByAction = false;
			}

			wasHeatingPan = heatingNow;

			if (heatLevel >= 45 && heatLevel <= 75 && game2State === "base") {
				panBase.classList.add("hidden");
				panBurned.classList.add("hidden");
				panCaramel.classList.remove("hidden");
				effectCandle.textContent = "Efecto: Caramelo en formación. Retira la vela en el punto exacto para ganar.";
			}

			updateHeatUI();
		}, 120);
	}
}

if (btnResetGame2) {
	btnResetGame2.addEventListener("click", () => {
		resetGame2();
		if (guide2) {
			guide2.textContent = guideInitialTexts.game2;
		}
	});
}

function moveCandleToClient(clientX, clientY) {
	const sceneRect = combScene.getBoundingClientRect();
	const candleRect = candleMove.getBoundingClientRect();
	const leftPx = clientX - sceneRect.left - dragOffsetX;
	const topPx = clientY - sceneRect.top - dragOffsetY;
	const leftPercent = (leftPx / sceneRect.width) * 100;
	const topPercent = (topPx / sceneRect.height) * 100;
	candleMove.style.left = `${leftPercent}%`;
	candleMove.style.top = `${topPercent}%`;
	keepCandleInsideScene();
	updateHeatUI();
}

candleMove.addEventListener("mousedown", (event) => {
	dragActive = true;
	const rect = candleMove.getBoundingClientRect();
	dragOffsetX = event.clientX - rect.left;
	dragOffsetY = event.clientY - rect.top;
	candleMove.classList.add("dragging");
});

document.addEventListener("mousemove", (event) => {
	if (!dragActive) {
		return;
	}
	moveCandleToClient(event.clientX, event.clientY);
});

document.addEventListener("mouseup", () => {
	dragActive = false;
	candleMove.classList.remove("dragging");
});

candleMove.addEventListener("touchstart", (event) => {
	event.preventDefault();
	dragActive = true;
	const touch = event.touches[0];
	const rect = candleMove.getBoundingClientRect();
	dragOffsetX = touch.clientX - rect.left;
	dragOffsetY = touch.clientY - rect.top;
	candleMove.classList.add("dragging");
});

document.addEventListener("touchmove", (event) => {
	if (!dragActive) {
		return;
	}
	const touch = event.touches[0];
	moveCandleToClient(touch.clientX, touch.clientY);
}, { passive: false });

document.addEventListener("touchend", () => {
	dragActive = false;
	candleMove.classList.remove("dragging");
});

updateGame2HeatLoop();

const effectMilk = document.getElementById("effectMilk");
const milkStage = document.getElementById("milkStage");
const milkProgress = document.getElementById("milkProgress");
const decompScene = document.getElementById("decompScene");
const milkFreshImg = document.getElementById("milkFreshImg");
const milkBadImg = document.getElementById("milkBadImg");
const sunDrag = document.getElementById("sunDrag");
const game3Panel = document.getElementById("game3");
let milkState = 0;
let draggingSun = false;
let dragSunOffsetX = 0;
let dragSunOffsetY = 0;

function positionSunDefault() {
	if (!sunDrag) {
		return;
	}
	sunDrag.style.left = "5%";
	sunDrag.style.top = "6%";
}

function isSunNearMilk() {
	if (!sunDrag || !milkFreshImg) {
		return false;
	}
	const sunRect = sunDrag.getBoundingClientRect();
	const milkRect = milkFreshImg.getBoundingClientRect();
	const overlapX = Math.max(0, Math.min(sunRect.right, milkRect.right) - Math.max(sunRect.left, milkRect.left));
	const overlapY = Math.max(0, Math.min(sunRect.bottom, milkRect.bottom) - Math.max(sunRect.top, milkRect.top));
	const overlapArea = overlapX * overlapY;
	if (overlapArea > 900) {
		return true;
	}
	const sunCenterX = sunRect.left + sunRect.width / 2;
	const sunCenterY = sunRect.top + sunRect.height / 2;
	const milkCenterX = milkRect.left + milkRect.width / 2;
	const milkCenterY = milkRect.top + milkRect.height / 2;
	const distance = Math.hypot(sunCenterX - milkCenterX, sunCenterY - milkCenterY);
	return distance <= 180;
}

function moveSunToClient(clientX, clientY) {
	if (!decompScene || !sunDrag) {
		return;
	}
	const sceneRect = decompScene.getBoundingClientRect();
	const sunRect = sunDrag.getBoundingClientRect();
	const leftPx = clientX - sceneRect.left - dragSunOffsetX;
	const topPx = clientY - sceneRect.top - dragSunOffsetY;
	const leftPercent = (leftPx / sceneRect.width) * 100;
	const topPercent = (topPx / sceneRect.height) * 100;
	const maxLeft = ((sceneRect.width - sunRect.width) / sceneRect.width) * 100;
	const maxTop = ((sceneRect.height - sunRect.height) / sceneRect.height) * 100;

	let nextLeft = leftPercent;
	let nextTop = topPercent;
	if (nextLeft < 0) nextLeft = 0;
	if (nextTop < 0) nextTop = 0;
	if (nextLeft > maxLeft) nextLeft = maxLeft;
	if (nextTop > maxTop) nextTop = maxTop;

	sunDrag.style.left = `${nextLeft}%`;
	sunDrag.style.top = `${nextTop}%`;
}

function resetGame3() {
	milkState = 0;
	milkFreshImg.classList.remove("hidden");
	milkBadImg.classList.add("hidden");
	effectMilk.textContent = "Efecto: La leche está en buen estado.";
	milkStage.textContent = "Estado actual: leche fresca y estable.";
	if (milkProgress) {
		milkProgress.style.width = "0%";
	}
	positionSunDefault();
	if (guide3) {
		guide3.textContent = guideInitialTexts.game3;
	}
	resetGameScore("q3", "result3");
}

if (sunDrag && decompScene) {
	sunDrag.addEventListener("mousedown", (event) => {
		draggingSun = true;
		const rect = sunDrag.getBoundingClientRect();
		dragSunOffsetX = event.clientX - rect.left;
		dragSunOffsetY = event.clientY - rect.top;
		sunDrag.classList.add("dragging");
	});

	document.addEventListener("mousemove", (event) => {
		if (!draggingSun) {
			return;
		}
		moveSunToClient(event.clientX, event.clientY);
	});

	document.addEventListener("mouseup", () => {
		draggingSun = false;
		sunDrag.classList.remove("dragging");
	});

	sunDrag.addEventListener("touchstart", (event) => {
		event.preventDefault();
		draggingSun = true;
		const touch = event.touches[0];
		const rect = sunDrag.getBoundingClientRect();
		dragSunOffsetX = touch.clientX - rect.left;
		dragSunOffsetY = touch.clientY - rect.top;
		sunDrag.classList.add("dragging");
	}, { passive: false });

	document.addEventListener("touchmove", (event) => {
		if (!draggingSun) {
			return;
		}
		const touch = event.touches[0];
		moveSunToClient(touch.clientX, touch.clientY);
	}, { passive: false });

	document.addEventListener("touchend", () => {
		draggingSun = false;
		sunDrag.classList.remove("dragging");
	});
}

setInterval(() => {
	if (!game3Panel || game3Panel.classList.contains("hidden") || milkState >= 100) {
		return;
	}

	if (isSunNearMilk()) {
		milkState = Math.min(100, milkState + 0.85);
		effectMilk.textContent = "Efecto: el calor acelera el deterioro químico de la leche.";
		if (milkState < 40) {
			milkStage.textContent = "Estado actual: calentándose, aún fresca.";
		} else if (milkState < 80) {
			milkStage.textContent = "Estado actual: inestable, inician transformaciones químicas.";
		} else {
			milkStage.textContent = "Estado actual: casi dañada por descomposición acelerada.";
		}
	} else {
		milkState = Math.max(0, milkState - 0.08);
		if (milkState < 100) {
			effectMilk.textContent = "Efecto: lejos del calor intenso, la leche se mantiene más estable.";
		}
	}

	if (milkProgress) {
		milkProgress.style.width = `${milkState}%`;
	}

	if (milkState >= 100) {
		milkFreshImg.classList.add("hidden");
		milkBadImg.classList.remove("hidden");
		effectMilk.textContent = "Efecto: la leche se dañó por descomposición acelerada por calor.";
		milkStage.textContent = "Estado actual: leche dañada por descomposición.";
		if (guide3) {
			guide3.textContent = "¡Completaste la mecánica! El calor aceleró la descomposición. Ahora lee la información de abajo y luego realiza la evaluación.";
		}
		unlockQuiz("quiz3");
	}
}, 90);

const displacementScene = document.getElementById("displacementScene");
const tubImg = document.getElementById("tubImg");
const chainOxImg = document.getElementById("chainOxImg");
const foilImg = document.getElementById("foilImg");
const chainCleanImg = document.getElementById("chainCleanImg");
const effectRust = document.getElementById("effectRust");
const rustStage = document.getElementById("rustStage");
const rustProgress = document.getElementById("rustProgress");
let chainInTub = false;
let foilInTub = false;
let game4Done = false;
let rubProgress4 = 0;
let lastRubAt = 0;
let dragItemActive = null;
let dragOffsetRustX = 0;
let dragOffsetRustY = 0;

function keepDragInsideScene(item) {
	const sceneRect = displacementScene.getBoundingClientRect();
	const itemRect = item.getBoundingClientRect();

	let nextLeft = parseFloat(item.style.left || "8");
	let nextTop = parseFloat(item.style.top || "12");

	const maxLeft = ((sceneRect.width - itemRect.width) / sceneRect.width) * 100;
	const maxTop = ((sceneRect.height - itemRect.height) / sceneRect.height) * 100;

	if (nextLeft < 0) nextLeft = 0;
	if (nextTop < 0) nextTop = 0;
	if (nextLeft > maxLeft) nextLeft = maxLeft;
	if (nextTop > maxTop) nextTop = maxTop;

	item.style.left = `${nextLeft}%`;
	item.style.top = `${nextTop}%`;
}

function isInsideTub(item) {
	const itemRect = item.getBoundingClientRect();
	const tubRect = tubImg.getBoundingClientRect();
	const itemCenterX = itemRect.left + itemRect.width / 2;
	const itemCenterY = itemRect.top + itemRect.height / 2;

	return (
		itemCenterX >= tubRect.left + 20 &&
		itemCenterX <= tubRect.right - 20 &&
		itemCenterY >= tubRect.top + 30 &&
		itemCenterY <= tubRect.bottom - 12
	);
}

function updateGame4StateText() {
	if (game4Done) {
		rustStage.textContent = "Estado actual: cadena limpia (oxidación removida).";
		if (rustProgress) {
			rustProgress.style.width = "100%";
		}
		return;
	}

	if (!chainInTub) {
		rustStage.textContent = "Estado actual: falta meter la cadena oxidada en la tina.";
		if (rustProgress) {
			rustProgress.style.width = "33%";
		}
		return;
	}

	if (!foilInTub) {
		rustStage.textContent = "Estado actual: cadena en tina. Ahora mete el aluminio.";
		if (rustProgress) {
			rustProgress.style.width = "66%";
		}
		return;
	}

	rustStage.textContent = "Estado actual: cadena + aluminio en tina. Frótalos arrastrando uno sobre otro.";
	if (rustProgress) {
		rustProgress.style.width = `${85 + Math.min(14, Math.floor(rubProgress4 / 3))}%`;
	}
}

function isOverlapping(a, b) {
	const ra = a.getBoundingClientRect();
	const rb = b.getBoundingClientRect();
	return !(ra.right < rb.left || ra.left > rb.right || ra.bottom < rb.top || ra.top > rb.bottom);
}

function completeGame4Cleaning() {
	game4Done = true;
	chainOxImg.classList.add("hidden");
	chainCleanImg.classList.remove("hidden");
	if (rustProgress) {
		rustProgress.style.width = "100%";
	}
	rustStage.textContent = "Estado actual: cadena limpia (oxidación removida).";
	effectRust.textContent = "Efecto: La oxidación se removió y apareció la cadena limpia.";
	if (guide4) {
		guide4.textContent = "¡Completaste la mecánica! Al frotar cadena y aluminio se favoreció la reacción y la plata recuperó su brillo. Ahora lee la información de abajo y luego realiza la evaluación.";
	}
	unlockQuiz("quiz4");
}

function tryRubReaction() {
	if (game4Done || !chainInTub || !foilInTub) {
		return;
	}

	if (!isOverlapping(chainOxImg, foilImg)) {
		return;
	}

	const now = Date.now();
	if (now - lastRubAt < 120) {
		return;
	}
	lastRubAt = now;
	rubProgress4 += 1;

	effectRust.textContent = `Efecto: frotando... avance ${Math.min(100, rubProgress4 * 10)}%`;
	if (guide4) {
		guide4.textContent = "Muy bien, sigue frotando cadena y aluminio para retirar la oxidación.";
	}
	updateGame4StateText();

	if (rubProgress4 >= 10) {
		completeGame4Cleaning();
	}
}

function resetGame4() {
	chainInTub = false;
	foilInTub = false;
	game4Done = false;
	rubProgress4 = 0;
	lastRubAt = 0;
	chainCleanImg.classList.add("hidden");
	chainOxImg.classList.remove("hidden");
	chainOxImg.style.left = "8%";
	chainOxImg.style.top = "12%";
	foilImg.classList.remove("hidden");
	foilImg.style.left = "78%";
	foilImg.style.top = "12%";
	effectRust.textContent = "Efecto: Aún no hay limpieza de oxidación.";
	rustStage.textContent = "Estado actual: cadena oxidada fuera de la tina.";
	if (rustProgress) {
		rustProgress.style.width = "0%";
	}
	if (guide4) {
		guide4.textContent = guideInitialTexts.game4;
	}
	resetGameScore("q4", "result4");
}

function moveRustItemToClient(item, clientX, clientY) {
	const sceneRect = displacementScene.getBoundingClientRect();
	const leftPx = clientX - sceneRect.left - dragOffsetRustX;
	const topPx = clientY - sceneRect.top - dragOffsetRustY;
	const leftPercent = (leftPx / sceneRect.width) * 100;
	const topPercent = (topPx / sceneRect.height) * 100;
	item.style.left = `${leftPercent}%`;
	item.style.top = `${topPercent}%`;
	keepDragInsideScene(item);
}

function startRustDrag(item, clientX, clientY) {
	if (game4Done) {
		return;
	}
	dragItemActive = item;
	const rect = item.getBoundingClientRect();
	dragOffsetRustX = clientX - rect.left;
	dragOffsetRustY = clientY - rect.top;
	item.classList.add("dragging");
}

function stopRustDrag() {
	if (!dragItemActive) {
		return;
	}

	dragItemActive.classList.remove("dragging");

	if (game4Done) {
		dragItemActive = null;
		return;
	}

	if (dragItemActive === chainOxImg && isInsideTub(chainOxImg)) {
		chainInTub = true;
		effectRust.textContent = "Efecto: La cadena oxidada está dentro de la tina.";
		if (guide4) {
			guide4.textContent = "Bien: ya metiste la cadena. El agua sirve de medio para la reacción. Ahora mete el aluminio.";
		}
	}

	if (dragItemActive === foilImg && isInsideTub(foilImg)) {
		foilInTub = true;
		effectRust.textContent = "Efecto: El aluminio también está en la tina.";
		if (guide4) {
			guide4.textContent = "Perfecto: ya están ambos en agua. Ahora frótalos: así aumenta contacto y la reacción se acelera.";
		}
	}

	updateGame4StateText();
	tryRubReaction();
	dragItemActive = null;
}

chainOxImg.addEventListener("mousedown", (event) => {
	startRustDrag(chainOxImg, event.clientX, event.clientY);
});

foilImg.addEventListener("mousedown", (event) => {
	startRustDrag(foilImg, event.clientX, event.clientY);
});

document.addEventListener("mousemove", (event) => {
	if (!dragItemActive) {
		return;
	}
	moveRustItemToClient(dragItemActive, event.clientX, event.clientY);
	tryRubReaction();
});

document.addEventListener("mouseup", stopRustDrag);

chainOxImg.addEventListener("touchstart", (event) => {
	event.preventDefault();
	const touch = event.touches[0];
	startRustDrag(chainOxImg, touch.clientX, touch.clientY);
});

foilImg.addEventListener("touchstart", (event) => {
	event.preventDefault();
	const touch = event.touches[0];
	startRustDrag(foilImg, touch.clientX, touch.clientY);
});

document.addEventListener("touchmove", (event) => {
	if (!dragItemActive) {
		return;
	}
	const touch = event.touches[0];
	moveRustItemToClient(dragItemActive, touch.clientX, touch.clientY);
	tryRubReaction();
}, { passive: false });

document.addEventListener("touchend", stopRustDrag);


const doubleSubScene = document.getElementById("doubleSubScene");
const doubleSubMilk = document.getElementById("doubleSubMilk");
const doubleSubSpoon = document.getElementById("doubleSubSpoon");
const doubleSubLemon = document.getElementById("doubleSubLemon");
const doubleSubStep = document.getElementById("doubleSubStep");
const doubleSubMixStatus = document.getElementById("doubleSubMixStatus");
const effectSoap = document.getElementById("effectSoap");
const soapStage = document.getElementById("soapStage");

let isSpoonDragging = false;
let spoonOffsetX = 0;
let spoonOffsetY = 0;
let spoonLastAngle = null;
let spoonAngleAccum = 0;
let spoonTurns = 0;
let game5Prepared = false;
let game5Completed = false;

function keepSpoonInsideScene() {
	if (!doubleSubScene || !doubleSubSpoon) {
		return;
	}
	const sceneRect = doubleSubScene.getBoundingClientRect();
	const spoonRect = doubleSubSpoon.getBoundingClientRect();

	let nextLeft = parseFloat(doubleSubSpoon.style.left || "9");
	let nextTop = parseFloat(doubleSubSpoon.style.top || "10");

	const maxLeft = ((sceneRect.width - spoonRect.width) / sceneRect.width) * 100;
	const maxTop = ((sceneRect.height - spoonRect.height) / sceneRect.height) * 100;

	if (nextLeft < 0) nextLeft = 0;
	if (nextTop < 0) nextTop = 0;
	if (nextLeft > maxLeft) nextLeft = maxLeft;
	if (nextTop > maxTop) nextTop = maxTop;

	doubleSubSpoon.style.left = `${nextLeft}%`;
	doubleSubSpoon.style.top = `${nextTop}%`;
}

function normalizeAngleDelta(delta) {
	let fixed = delta;
	while (fixed > Math.PI) fixed -= Math.PI * 2;
	while (fixed < -Math.PI) fixed += Math.PI * 2;
	return fixed;
}

function updateGame5MixingProgress() {
	if (!doubleSubMilk || !doubleSubSpoon || game5Prepared || game5Completed) {
		return;
	}

	const milkRect = doubleSubMilk.getBoundingClientRect();
	const spoonRect = doubleSubSpoon.getBoundingClientRect();
	const milkCenterX = milkRect.left + milkRect.width / 2;
	const milkCenterY = milkRect.top + milkRect.height / 2;
	const spoonCenterX = spoonRect.left + spoonRect.width / 2;
	const spoonCenterY = spoonRect.top + spoonRect.height / 2;
	const dx = spoonCenterX - milkCenterX;
	const dy = spoonCenterY - milkCenterY;
	const radius = Math.hypot(dx, dy);

	const minRadius = milkRect.width * 0.12;
	const maxRadius = milkRect.width * 0.45;
	if (radius < minRadius || radius > maxRadius) {
		spoonLastAngle = null;
		return;
	}

	const angle = Math.atan2(dy, dx);
	if (spoonLastAngle !== null) {
		const delta = normalizeAngleDelta(angle - spoonLastAngle);
		spoonAngleAccum += Math.abs(delta);
		const newTurns = Math.min(4, Math.floor(spoonAngleAccum / (Math.PI * 2)));
		if (newTurns !== spoonTurns) {
			spoonTurns = newTurns;
			doubleSubMixStatus.textContent = `Mezcla circular: ${spoonTurns}/4 vueltas.`;
		}
	}
	spoonLastAngle = angle;

	if (spoonTurns >= 4) {
		game5Prepared = true;
		doubleSubLemon.classList.remove("hidden");
		doubleSubStep.textContent = "Paso 2: arrastra la rodaja de limón y suéltala dentro del vaso de leche.";
		doubleSubMixStatus.textContent = "¡Bien mezclado! Ahora añade el reactivo ácido (Limón) para romper las parejas actuales.";
		effectSoap.textContent = "Preparación completada: ya puedes agregar el limón.";
		if (guide5) {
			guide5.textContent = "¡Bien mezclado! Ahora añade el reactivo ácido (Limón) para romper las parejas actuales.";
		}
	}
}

function moveSpoonToClient(clientX, clientY) {
	if (!doubleSubScene || !doubleSubSpoon) {
		return;
	}
	const sceneRect = doubleSubScene.getBoundingClientRect();
	const leftPx = clientX - sceneRect.left - spoonOffsetX;
	const topPx = clientY - sceneRect.top - spoonOffsetY;
	const leftPercent = (leftPx / sceneRect.width) * 100;
	const topPercent = (topPx / sceneRect.height) * 100;
	doubleSubSpoon.style.left = `${leftPercent}%`;
	doubleSubSpoon.style.top = `${topPercent}%`;
	keepSpoonInsideScene();
	updateGame5MixingProgress();
}

function completeGame5Reaction() {
	game5Completed = true;
	doubleSubMilk.src = "image/leche_doble_sustitucion.png";
	doubleSubMilk.alt = "Leche con grumos y suero por doble sustitución";
	doubleSubLemon.classList.add("hidden");
	doubleSubStep.textContent = "Paso 3 completado: la reacción ocurrió y se observan grumos.";
	doubleSubMixStatus.textContent = "Reacción completada.";
	soapStage.textContent = "Estado actual: precipitado visible (cuajada) y separación de suero.";
	effectSoap.textContent = "¡Mira esos grumos! Los iones del limón y de la leche cambiaron de pareja. El resultado es un sólido llamado precipitado. ¡Así se separa la cuajada para hacer queso!";
	if (guide5) {
		guide5.textContent = "¡Completaste la mecánica! Se formó precipitado por intercambio iónico. Ahora lee la información de abajo y luego realiza la evaluación.";
	}
	unlockQuiz("quiz5");
}

function resetGame5() {
	if (!doubleSubScene || !doubleSubMilk || !doubleSubSpoon || !doubleSubLemon) {
		return;
	}
	isSpoonDragging = false;
	spoonOffsetX = 0;
	spoonOffsetY = 0;
	spoonLastAngle = null;
	spoonAngleAccum = 0;
	spoonTurns = 0;
	game5Prepared = false;
	game5Completed = false;

	doubleSubMilk.src = "image/leche.png";
	doubleSubMilk.alt = "Vaso de leche fresca";
	doubleSubSpoon.style.left = "9%";
	doubleSubSpoon.style.top = "10%";
	doubleSubLemon.classList.add("hidden");

	doubleSubStep.textContent = "Paso 1: mueve la cuchara dentro del vaso en círculos para mezclar.";
	doubleSubMixStatus.textContent = "Mezcla circular: 0/4 vueltas.";
	soapStage.textContent = "Estado actual: leche fresca, sin precipitado.";
	effectSoap.textContent = "La leche está lista para mezclar. Haz círculos con la cuchara.";
	if (guide5) {
		guide5.textContent = guideInitialTexts.game5;
	}
	resetGameScore("q5", "result5");
}

if (doubleSubSpoon && doubleSubScene) {
	doubleSubSpoon.addEventListener("dragstart", (event) => {
		event.preventDefault();
	});

	doubleSubSpoon.addEventListener("mousedown", (event) => {
		isSpoonDragging = true;
		const rect = doubleSubSpoon.getBoundingClientRect();
		spoonOffsetX = event.clientX - rect.left;
		spoonOffsetY = event.clientY - rect.top;
		spoonLastAngle = null;
		doubleSubSpoon.classList.add("dragging");
	});

	document.addEventListener("mousemove", (event) => {
		if (!isSpoonDragging) {
			return;
		}
		moveSpoonToClient(event.clientX, event.clientY);
	});

	document.addEventListener("mouseup", () => {
		isSpoonDragging = false;
		if (doubleSubSpoon) {
			doubleSubSpoon.classList.remove("dragging");
		}
	});

	doubleSubSpoon.addEventListener("touchstart", (event) => {
		event.preventDefault();
		isSpoonDragging = true;
		const touch = event.touches[0];
		const rect = doubleSubSpoon.getBoundingClientRect();
		spoonOffsetX = touch.clientX - rect.left;
		spoonOffsetY = touch.clientY - rect.top;
		spoonLastAngle = null;
		doubleSubSpoon.classList.add("dragging");
	}, { passive: false });

	document.addEventListener("touchmove", (event) => {
		if (!isSpoonDragging) {
			return;
		}
		const touch = event.touches[0];
		moveSpoonToClient(touch.clientX, touch.clientY);
	}, { passive: false });

	document.addEventListener("touchend", () => {
		isSpoonDragging = false;
		if (doubleSubSpoon) {
			doubleSubSpoon.classList.remove("dragging");
		}
	});
}

if (doubleSubLemon && doubleSubMilk) {
	doubleSubLemon.addEventListener("dragstart", (event) => {
		event.dataTransfer.setData("text/plain", "doubleSubLemon");
	});

	doubleSubMilk.addEventListener("dragover", (event) => {
		event.preventDefault();
	});

	doubleSubMilk.addEventListener("drop", (event) => {
		event.preventDefault();
		const itemId = event.dataTransfer.getData("text/plain");
		if (itemId !== "doubleSubLemon") {
			return;
		}

		if (!game5Prepared) {
			effectSoap.textContent = "Primero mezcla con la cuchara en círculos (4 vueltas) y luego agrega el limón.";
			if (guide5) {
				guide5.textContent = "Antes del limón, completa la mezcla circular para preparar la reacción.";
			}
			return;
		}

		if (!game5Completed) {
			completeGame5Reaction();
		}
	});
}

const acidLemonItem = document.getElementById("acidLemonItem");
const acidBicarbonateItem = document.getElementById("acidBicarbonateItem");
const acidDropZone = document.getElementById("acidDropZone");
const acidCabbageImage = document.getElementById("acidCabbageImage");
const acidPhaseLabel = document.getElementById("acidPhaseLabel");
const acidDropHint = document.getElementById("acidDropHint");
const effectAntacid = document.getElementById("effectAntacid");
const acidStage = document.getElementById("acidStage");
const phFill = document.getElementById("phFill");
const phLabel = document.getElementById("phLabel");

let acidGamePhase = 1;

function setAcidGameItemEnabled(item, enabled) {
	if (!item) {
		return;
	}
	item.setAttribute("draggable", enabled ? "true" : "false");
	if (enabled) {
		item.classList.remove("acid-story-item--used");
	} else {
		item.classList.add("acid-story-item--used");
	}
}

function resetGame6() {
	if (!acidCabbageImage || !acidLemonItem || !acidBicarbonateItem || !acidDropZone) {
		return;
	}
	acidGamePhase = 1;
	acidCabbageImage.src = "image/repollo.png";
	acidCabbageImage.alt = "Vaso con repollo morado";
	acidBicarbonateItem.classList.add("hidden");
	setAcidGameItemEnabled(acidLemonItem, true);
	setAcidGameItemEnabled(acidBicarbonateItem, true);
	acidDropZone.classList.remove("acid-story-dropzone--ready");

	if (guide6) {
		guide6.textContent = guideInitialTexts.game6;
	}
	if (acidPhaseLabel) {
		acidPhaseLabel.innerHTML = "<strong>Fase 1:</strong> ¡Robemos el Limón! Los limones tienen Ácido Cítrico. Arrástralo al vaso para ver qué pasa.";
	}
	if (acidDropHint) {
		acidDropHint.textContent = "Suelta aquí el limón para iniciar el cambio de color.";
	}
	effectAntacid.textContent = "El juego se activa en dos fases: primero limón (ácido) y luego bicarbonato (base).";
	acidStage.textContent = "Estado: vaso de repollo en color original.";
	if (phFill) {
		phFill.style.width = "50%";
	}
	if (phLabel) {
		phLabel.textContent = "pH aproximado: 7.0 (cercano a neutro)";
	}

	resetGameScore("q6", "result6");
}

const btnResetGame1 = document.getElementById("btnResetGame1");
const btnResetGame3 = document.getElementById("btnResetGame3");
const btnResetGame4 = document.getElementById("btnResetGame4");
const btnResetGame5 = document.getElementById("btnResetGame5");
const btnResetGame6 = document.getElementById("btnResetGame6");

if (btnResetGame1) {
	btnResetGame1.addEventListener("click", resetGame1);
}
if (btnResetGame3) {
	btnResetGame3.addEventListener("click", resetGame3);
}
if (btnResetGame4) {
	btnResetGame4.addEventListener("click", resetGame4);
}
if (btnResetGame5) {
	btnResetGame5.addEventListener("click", resetGame5);
}
if (btnResetGame6) {
	btnResetGame6.addEventListener("click", resetGame6);
}

function applyPhaseOneAcidGame() {
	acidGamePhase = 2;
	acidCabbageImage.src = "image/rosado.png";
	acidCabbageImage.alt = "Vaso rosado en medio ácido";
	setAcidGameItemEnabled(acidLemonItem, false);
	acidBicarbonateItem.classList.remove("hidden");
	acidDropZone.classList.add("acid-story-dropzone--ready");

	if (guide6) {
		guide6.textContent = "Excelente: el limón aportó ácido cítrico, bajó el pH y por eso el indicador de repollo cambió a rosado. Eso representa un medio ácido.";
	}
	if (acidPhaseLabel) {
		acidPhaseLabel.innerHTML = "<strong>Fase 2:</strong> ahora arrastra el bicarbonato al vaso rosado para subir el pH.";
	}
	if (acidDropHint) {
		acidDropHint.textContent = "Suelta aquí el bicarbonato para completar la neutralización.";
	}
	effectAntacid.textContent = "Cambio a rosado: el pH bajó y el medio se volvió ácido.";
	acidStage.textContent = "Estado: vaso rosado (medio ácido).";
	if (phFill) {
		phFill.style.width = "20%";
	}
	if (phLabel) {
		phLabel.textContent = "pH aproximado: 3.0 (ácido)";
	}
}

function applyPhaseTwoAcidGame() {
	acidGamePhase = 3;
	acidCabbageImage.src = "image/azul.png";
	acidCabbageImage.alt = "Vaso azul en medio básico";
	setAcidGameItemEnabled(acidBicarbonateItem, false);
	acidDropZone.classList.remove("acid-story-dropzone--ready");

	if (guide6) {
		guide6.textContent = "¡Completaste la mecánica! El bicarbonato actuó como base y el indicador cambió de rosado a azul. Ahora lee la información de abajo y luego realiza la evaluación.";
	}
	if (acidPhaseLabel) {
		acidPhaseLabel.innerHTML = "<strong>Completado:</strong> primero ácido (rosado), luego base (azul).";
	}
	if (acidDropHint) {
		acidDropHint.textContent = "¡Juego completado! Ya puedes responder la evaluación.";
	}
	effectAntacid.textContent = "Cambio a azul: el pH subió y el medio se volvió básico.";
	acidStage.textContent = "Estado: vaso azul (medio básico).";
	if (phFill) {
		phFill.style.width = "80%";
	}
	if (phLabel) {
		phLabel.textContent = "pH aproximado: 9.0 (básico)";
	}
	unlockQuiz("quiz6");
}

function handleAcidDrop(itemId) {
	if (itemId === "acidLemonItem") {
		if (acidGamePhase === 1) {
			applyPhaseOneAcidGame();
			return;
		}
		if (guide6) {
			guide6.textContent = "El limón ya se usó. Ahora toca arrastrar bicarbonato para subir el pH.";
		}
		return;
	}

	if (itemId === "acidBicarbonateItem") {
		if (acidGamePhase === 2) {
			applyPhaseTwoAcidGame();
			return;
		}
		if (guide6) {
			guide6.textContent = "Primero arrastra el limón para que el vaso pase a rosado (fase ácida).";
		}
	}
}

if (acidLemonItem && acidBicarbonateItem && acidDropZone) {
	acidLemonItem.addEventListener("dragstart", (event) => {
		event.dataTransfer.setData("text/plain", "acidLemonItem");
	});

	acidBicarbonateItem.addEventListener("dragstart", (event) => {
		event.dataTransfer.setData("text/plain", "acidBicarbonateItem");
	});

	acidDropZone.addEventListener("dragover", (event) => {
		event.preventDefault();
	});

	acidDropZone.addEventListener("drop", (event) => {
		event.preventDefault();
		const itemId = event.dataTransfer.getData("text/plain");
		handleAcidDrop(itemId);
	});
}

quizButtons.forEach((button) => {
	button.addEventListener("click", () => {
		const question = button.dataset.question;
		const answer = button.dataset.answer;
		const resultId = button.dataset.result;
		const result = document.getElementById(resultId);
		const selected = document.querySelector(`input[name="${question}"]:checked`);

		if (!selected) {
			result.textContent = "Selecciona una opción antes de revisar.";
			result.classList.remove("ok");
			result.classList.add("bad");
			return;
		}

		if (selected.value === answer) {
			if (question === "q2") {
				if (game2WonByAction) {
					game2Passed = true;
					setGameScore("q2", true);
					scoreGame2 = 5;
					updateScoreGame2();
					game2Status.textContent = "✅ Nivel superado: hiciste bien la mecánica y respondiste bien la evaluación.";
					game2Status.classList.remove("hidden");
					if (guide2) {
						guide2.textContent = "¡Excelente! Ya pasaste el juego de combinación. Leíste la explicación y respondiste correctamente.";
					}
					result.textContent = "✅ Correcto. Evaluación aprobada. ¡Nivel superado!";
				} else {
					setGameScore("q2", false);
					scoreGame2 = 0;
					updateScoreGame2();
					result.textContent = "⚠️ Primero debes ganar la mecánica del juego y luego responder la evaluación.";
					result.classList.remove("ok");
					result.classList.add("bad");
					return;
				}
			} else {
				setGameScore(question, true);
				result.textContent = "✅ Correcto. ¡Muy bien!";
			}
			result.classList.remove("bad");
			result.classList.add("ok");
			return;
		}

		if (question === "q2") {
			game2Passed = false;
			setGameScore("q2", false);
			scoreGame2 = 0;
			updateScoreGame2();
			game2Status.textContent = "❌ Incorrecto. Vuelve a intentarlo.";
			game2Status.classList.remove("hidden");
			result.textContent = "❌ Incorrecto. Vuelve a intentarlo.";
			result.classList.remove("ok");
			result.classList.add("bad");
			if (guide2) {
				guide2.textContent = "Respuesta incorrecta. Vuelve a intentarlo cuando quieras.";
			}
			return;
		}

		setGameScore(question, false);
		result.textContent = "❌ Incorrecto. Vuelve a intentarlo.";
		result.classList.remove("ok");
		result.classList.add("bad");
	});
});
