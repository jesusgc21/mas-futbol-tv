// 1. Buscamos el elemento de video en tu HTML
var video = document.getElementById('videoPlayer');

// 2. Definimos la URL del stream (Aquí pondrás tu canal de fútbol después)
// Por ahora usamos una señal de prueba pública:
var source = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';

// 3. Verificamos si el navegador soporta HLS (la mayoría de PC)
if (Hls.isSupported()) {
    var hls = new Hls();
    hls.loadSource(source); // Cargamos la señal
    hls.attachMedia(video); // La "enchufamos" al reproductor
    hls.on(Hls.Events.MANIFEST_PARSED, function() {
        video.play(); // Le damos play automático
    });
}
// 4. Esto es para Safari (iPhone/Mac) que ya trae HLS de fábrica
else if (video.canPlayType('application/vnd.apple.mpegurl')) {
    video.src = source;
    video.addEventListener('loadedmetadata', function() {
        video.play();
    });
}