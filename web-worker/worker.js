console.log("Worker: Script carregado.");

addEventListener("message", (e) => {
	if (e.data === "start") {
		console.log("Worker: Iniciando cálculo pesado...");
		const start = Date.now();

		while (Date.now() - start < 5000) {}
		const result = "Cálculo no Web Worker CONCLUÍDO!";
		console.log("Worker: Cálculo finalizado. Enviando resultado de volta.");

		postMessage(result);
	}
});
