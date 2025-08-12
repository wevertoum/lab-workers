console.log("Worker: Script carregado.");

addEventListener("message", (e) => {
	console.log("Worker: Mensagem recebida da thread principal:", e.data);
	// get the current path url
	const currentPath = window.location.href;
	console.log("Worker: Caminho atual:", currentPath);
	if (e.data === "start") {
		console.log("Worker: Iniciando cálculo pesado...");
		const start = Date.now();

		while (Date.now() - start < 5000) {}
		const result = "Cálculo no Web Worker CONCLUÍDO!";
		console.log("Worker: Cálculo finalizado. Enviando resultado de volta.");

		postMessage(result);
	}
});
