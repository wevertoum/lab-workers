const mainThreadBtn = document.getElementById("main-thread-btn");
const workerBtn = document.getElementById("worker-btn");
const resultEl = document.getElementById("result");
const counterEl = document.getElementById("counter");

let count = 10;
setInterval(() => {
	count--;
	if (count < 1) {
		count = 10;
	}
	counterEl.textContent = count;
}, 1000);

function heavyCalculation() {
	console.log("Iniciando cálculo pesado na thread principal...");
	const start = Date.now();

	while (Date.now() - start < 5000) {}
	const result = "Cálculo na thread principal CONCLUÍDO!";
	console.log(result);
	return result;
}

mainThreadBtn.addEventListener("click", () => {
	resultEl.textContent = "Calculando na thread principal... A UI vai travar!";
	const result = heavyCalculation();
	resultEl.textContent = result;
});

workerBtn.addEventListener("click", () => {
	resultEl.textContent =
		"Iniciando com Web Worker... A UI continua responsiva!";

	console.log("Worker: Mensagem recebida da thread principal:", e.data);

	const currentPath = window.location.href;
	console.log("Worker: Caminho atual:", currentPath);

	const myWorker = new Worker("worker.js");

	myWorker.postMessage("start");
	console.log("Mensagem enviada para o worker.");

	myWorker.onmessage = (e) => {
		console.log("Mensagem recebida do worker:", e.data);
		resultEl.textContent = e.data;
		myWorker.terminate();
	};
});
