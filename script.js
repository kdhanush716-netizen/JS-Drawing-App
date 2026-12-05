const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const penBtn = document.getElementById("penBtn");
const eraserBtn = document.getElementById("eraserBtn");
const colorPicker = document.getElementById("colorPicker");
const sizeSlider = document.getElementById("sizeSlider");
const sizeLabel = document.getElementById("sizeLabel");
const clearBtn = document.getElementById("clearBtn");
const saveBtn = document.getElementById("saveBtn");

let drawing = false;
let tool = "pen";

// White background (so saved PNG isn't transparent)
function fillWhite() {
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}
fillWhite();

ctx.lineCap = "round";
ctx.lineJoin = "round";

// Convert pointer position to canvas coordinates (handles CSS scaling)
function getPos(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (canvas.width / rect.width),
    y: (e.clientY - rect.top) * (canvas.height / rect.height),
  };
}

function startDraw(e) {
  drawing = true;
  const { x, y } = getPos(e);
  ctx.beginPath();
  ctx.moveTo(x, y);
  draw(e); // draws a dot on a simple click
}

function draw(e) {
  if (!drawing) return;
  const { x, y } = getPos(e);
  ctx.strokeStyle = tool === "eraser" ? "#ffffff" : colorPicker.value;
  ctx.lineWidth = sizeSlider.value;
  ctx.lineTo(x, y);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, y);
}

function stopDraw() {
  drawing = false;
  ctx.beginPath();
}

// Pointer events work for mouse, touch and pen
canvas.addEventListener("pointerdown", startDraw);
canvas.addEventListener("pointermove", draw);
window.addEventListener("pointerup", stopDraw);
canvas.addEventListener("pointerleave", stopDraw);

// Tool buttons
penBtn.addEventListener("click", () => {
  tool = "pen";
  penBtn.classList.add("active");
  eraserBtn.classList.remove("active");
});

eraserBtn.addEventListener("click", () => {
  tool = "eraser";
  eraserBtn.classList.add("active");
  penBtn.classList.remove("active");
});

sizeSlider.addEventListener("input", () => {
  sizeLabel.textContent = sizeSlider.value;
});

clearBtn.addEventListener("click", fillWhite);

saveBtn.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "my-drawing.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});
