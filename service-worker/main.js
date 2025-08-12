if ("serviceWorker" in navigator) {
	window.addEventListener("load", () => {
		navigator.serviceWorker
			.register("/sw.js")
			.then((registration) => {
				console.log(
					"Service Worker registrado com sucesso! Escopo:",
					registration.scope,
				);
			})
			.catch((error) => {
				console.log("Falha ao registrar o Service Worker:", error);
			});
	});
} else {
	console.log("Seu navegador não suporta Service Workers.");
}

const notifyBtn = document.getElementById("notify-btn");
const notifyStatus = document.getElementById("notify-status");

notifyBtn.addEventListener("click", () => {
	Notification.requestPermission().then((permission) => {
		if (permission === "granted") {
			notifyStatus.textContent =
				"Permissão concedida! Feche esta aba. A notificação chegará em 10 segundos.";
			console.log("Permissão para notificações concedida.");

			if (navigator.serviceWorker.controller) {
				console.log("Enviando mensagem para o Service Worker...");
				navigator.serviceWorker.controller.postMessage({
					command: "schedule-notification",
				});
			}
		} else {
			notifyStatus.textContent = "Permissão para notificações negada.";
			console.log("Permissão para notificações negada.");
		}
	});
});
