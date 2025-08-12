const CACHE_NAME = "meu-site-cache-v1";
const urlsToCache = [
	"/",
	"/style.css",
	"/main.js",
	"https://fastly.picsum.photos/id/237/200/300.jpg?hmac=TmmQSbShHz9CdQm0NkEjx1Dyh_Y984R9LpNrpvH2D_U",
];

self.addEventListener("install", (event) => {
	console.log("Service Worker: Instalando...");
	event.waitUntil(
		caches.open(CACHE_NAME).then((cache) => {
			console.log("Service Worker: Cache aberto. Adicionando arquivos...");
			return cache.addAll(urlsToCache);
		}),
	);
});

self.addEventListener("fetch", (event) => {
	event.respondWith(
		caches.match(event.request).then((response) => {
			if (response) {
				return response;
			}
			return fetch(event.request).then((networkResponse) => {
				return caches.open(CACHE_NAME).then((cache) => {
					cache.put(event.request, networkResponse.clone());
					return networkResponse;
				});
			});
		}),
	);
});

self.addEventListener("message", (event) => {
	if (event.data && event.data.command === "schedule-notification") {
		console.log("Service Worker: Comando para agendar notificação recebido.");

		setTimeout(() => {
			console.log("Service Worker: Mostrando a notificação agendada.");
			self.registration.showNotification("Notificação do Service Worker!", {
				body: "Esta mensagem foi enviada mesmo com a aba fechada!",
				icon: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
			});
		}, 10000);
	}
});
