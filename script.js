particlesJS.load('particles-js', 'https://cdn.jsdelivr.net/gh/VincentGarreau/particles.js/particles.json');

new QRCode(document.getElementById("qrcode"), {
    text: "https://yourwebsite.com",
    width: 150,
    height: 150,
});
