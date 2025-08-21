const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
let img = new Image();
let drawing = false;

// Sliders
const brightness = document.getElementById("brightness");
const contrast = document.getElementById("contrast");
const saturation = document.getElementById("saturation");
const brightnessVal = document.getElementById("brightnessVal");
const contrastVal = document.getElementById("contrastVal");
const saturationVal = document.getElementById("saturationVal");

// Upload imagem
document.getElementById("upload").addEventListener("change", function(e) {
  const reader = new FileReader();
  reader.onload = function(event) {
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      drawImage();
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(e.target.files[0]);
});

// Desenhar com caneta
canvas.addEventListener('mousedown', () => drawing = true);
canvas.addEventListener('mouseup', () => drawing = false);
canvas.addEventListener('mousemove', (e) => {
  if(!drawing) return;
  ctx.fillStyle = 'red';
  ctx.beginPath();
  ctx.arc(e.offsetX, e.offsetY, 5, 0, Math.PI*2);
  ctx.fill();
});

// Função para aplicar filtros
function applyFilter(filter) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.filter = filter;
  drawImage();
}

// Atualizar filtros de sliders
function drawImage() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.filter = `brightness(${brightness.value}%) contrast(${contrast.value}%) saturate(${saturation.value}%)`;
  ctx.drawImage(img, 0, 0);
}

brightness.addEventListener('input', () => {
  brightnessVal.textContent = brightness.value;
  drawImage();
});
contrast.addEventListener('input', () => {
  contrastVal.textContent = contrast.value;
  drawImage();
});
saturation.addEventListener('input', () => {
  saturationVal.textContent = saturation.value;
  drawImage();
});

// Girar imagem
function rotateImage(deg) {
  const radians = deg * Math.PI / 180;
  const tempCanvas = document.createElement('canvas');
  const tempCtx = tempCanvas.getContext('2d');
  tempCanvas.width = canvas.width;
  tempCanvas.height = canvas.height;
  tempCtx.drawImage(canvas, 0, 0);

  canvas.width = tempCanvas.height;
  canvas.height = tempCanvas.width;

  ctx.save();
  ctx.translate(canvas.width/2, canvas.height/2);
  ctx.rotate(radians);
  ctx.drawImage(tempCanvas, -tempCanvas.width/2, -tempCanvas.height/2);
  ctx.restore();
}

// Adicionar texto
function addText() {
  ctx.font = "40px Arial";
  ctx.fillStyle = "red";
  ctx.fillText("Minha Foto 😎", 50, 50);
}

// Baixar imagem
function downloadImage() {
  const link = document.createElement("a");
  link.download = "foto-editada.png";
  link.href = canvas.toDataURL();
  link.click();
}
