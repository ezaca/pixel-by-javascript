const INITIAL_CODE =
`return function main([x, y])
{
    return [255, 255, 255, 255];
}`;

const SDF_EXAMPLE_CODE =
`// Example using utility functions & 2D SDF circle
return function main(p)
{
    // Circle SDF: distance from center minus radius
    const radius = size.min / 4;
    const d = distance(p, center) - radius;
    
    // Conveniently turn distance into color
    return sdf(d);
};`;

const STORAGE_KEY = 'pixel_canvas_saved_code';

// Elements
const canvas = document.getElementById('render-canvas');
const ctx = canvas.getContext('2d');
const codeEditor = document.getElementById('code-editor');
const playBtn = document.getElementById('play-btn');
const presetBtn = document.getElementById('preset-btn');
const resetBtn = document.getElementById('reset-btn');
const resolutionSelect = document.getElementById('resolution-select');
const statusMsg = document.getElementById('status');
const canvasInfo = document.getElementById('canvas-info');
const tooltip = document.getElementById('pixel-tooltip');

// Stored active user function
let currentPixelFunc = null;

// Initialize editor: restore from localStorage if available, otherwise default to INITIAL_CODE
const savedCode = localStorage.getItem(STORAGE_KEY);
codeEditor.value = savedCode !== null ? savedCode : INITIAL_CODE;

// Tab indentation support in textarea
codeEditor.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    e.preventDefault();
    const start = codeEditor.selectionStart;
    const end = codeEditor.selectionEnd;
    codeEditor.value = codeEditor.value.substring(0, start) + '  ' + codeEditor.value.substring(end);
    codeEditor.selectionStart = codeEditor.selectionEnd = start + 2;
  }
});

function showStatus(message, isError = false) {
  statusMsg.textContent = message;
  statusMsg.className = `status-msg ${isError ? 'error' : 'success'}`;
}

function updateCanvasGlobals(width, height) {
  globalThis.size = [width, height];
  globalThis.center = [width / 2, height / 2];
}

function updateResolution() {
  const resolution = parseInt(resolutionSelect.value, 10);
  canvas.width = resolution;
  canvas.height = resolution;
  canvasInfo.textContent = `Size: ${resolution} × ${resolution} px`;
  updateCanvasGlobals(resolution, resolution);
}

function render() {
  const width = canvas.width;
  const height = canvas.height;
  const code = codeEditor.value;
  updateCanvasGlobals(width, height);

  let pixelFunc;
  try {
    // Evaluate the code using Function constructor
    const evalWrapper = new Function(code);
    pixelFunc = evalWrapper();

    if (typeof pixelFunc !== 'function') {
      throw new Error('Code must return a function: function main([x, y]) { ... }');
    }
  } catch (err) {
    showStatus(`Compile Error: ${err.message}`, true);
    return;
  }

  // Store the active function for reuse (e.g. mouse hover inspections)
  currentPixelFunc = pixelFunc;

  const startTime = performance.now();

  try {
    const imgData = ctx.createImageData(width, height);
    const data = imgData.data;

    let idx = 0;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        // Pass coordinates as an array [x, y], while also passing x, y for backwards compatibility
        const color = pixelFunc([x, y], x, y);

        // Fallback checks and assignments
        data[idx]     = color && color[0] !== undefined ? color[0] : 0;
        data[idx + 1] = color && color[1] !== undefined ? color[1] : 0;
        data[idx + 2] = color && color[2] !== undefined ? color[2] : 0;
        data[idx + 3] = color && color[3] !== undefined ? color[3] : 255;

        idx += 4;
      }
    }

    ctx.putImageData(imgData, 0, 0);

    const elapsed = (performance.now() - startTime).toFixed(1);
    showStatus(`Rendered ${width}×${height} in ${elapsed}ms!`, false);
  } catch (err) {
    showStatus(`Runtime Error: ${err.message}`, true);
  }
}

// Event Listeners
playBtn.addEventListener('click', () => {
  localStorage.setItem(STORAGE_KEY, codeEditor.value);
  render();
});

presetBtn.addEventListener('click', () => {
  codeEditor.value = SDF_EXAMPLE_CODE;
  render();
});

resetBtn.addEventListener('click', () => {
  codeEditor.value = INITIAL_CODE;
  showStatus('Code reset to default');
});

resolutionSelect.addEventListener('change', () => {
  updateResolution();
  render();
});

// Canvas hover tooltip
canvas.addEventListener('mousemove', (e) => {
  if (!currentPixelFunc) {
    tooltip.style.display = 'none';
    return;
  }

  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;

  const rawX = (e.clientX - rect.left) * scaleX;
  const rawY = (e.clientY - rect.top) * scaleY;

  const x = Math.floor(rawX);
  const y = Math.floor(rawY);

  if (x < 0 || x >= canvas.width || y < 0 || y >= canvas.height) {
    tooltip.style.display = 'none';
    return;
  }

  let result;
  try {
    result = currentPixelFunc([x, y], x, y);
  } catch (err) {
    result = `Error: ${err.message}`;
  }

  let displayResult;
  if (Array.isArray(result)) {
    displayResult = `[${result.map(v => typeof v === 'number' ? (Number.isInteger(v) ? v : v.toFixed(2)) : v).join(', ')}]`;
  } else if (result !== null && typeof result === 'object') {
    displayResult = JSON.stringify(result);
  } else {
    displayResult = String(result);
  }

  tooltip.innerHTML = `<div><strong>x:</strong> ${x}, <strong>y:</strong> ${y}</div><div><strong>result:</strong> ${displayResult}</div>`;
  tooltip.style.display = 'block';

  // Position tooltip relative to the wrapper
  const wrapperRect = canvas.parentElement.getBoundingClientRect();
  let posX = e.clientX - wrapperRect.left + 15;
  let posY = e.clientY - wrapperRect.top + 15;

  // Prevent popup from clipping outside the wrapper if near right/bottom edges
  const tipWidth = tooltip.offsetWidth || 140;
  const tipHeight = tooltip.offsetHeight || 50;
  if (posX + tipWidth > wrapperRect.width) {
    posX = e.clientX - wrapperRect.left - tipWidth - 10;
  }
  if (posY + tipHeight > wrapperRect.height) {
    posY = e.clientY - wrapperRect.top - tipHeight - 10;
  }

  tooltip.style.left = `${Math.max(0, posX)}px`;
  tooltip.style.top = `${Math.max(0, posY)}px`;
});

canvas.addEventListener('mouseleave', () => {
  tooltip.style.display = 'none';
});

// Initial run
updateResolution();
render();
