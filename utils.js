Object.defineProperty(Array.prototype, 'x', { get(){ return this[0]; }})
Object.defineProperty(Array.prototype, 'y', { get(){ return this[1]; }})
Object.defineProperty(Array.prototype, 'z', { get(){ return this[2]; }})
Object.defineProperty(Array.prototype, 'xy', { get(){ return [this[0], this[1]]; }})
Object.defineProperty(Array.prototype, 'yx', { get(){ return [this[1], this[0]]; }})
Object.defineProperty(Array.prototype, 'min', { get(){ return(
    ((this.length >= 3) && isNumber(this[2])) ? (Math.min(this[0], this[1], this[2])) :
    ((this.length >= 2) && isNumber(this[1])) ? (Math.min(this[0], this[1])) :
    this[0]); }})
Object.defineProperty(Array.prototype, 'max', { get(){ return(
    (this.length >= 3 && isNumber(this[2])) ? Math.max(this[0], this[1], this[2]) :
    (this.length >= 2 && isNumber(this[1])) ? Math.max(this[0], this[1]) :
    this[0]); }})

// --- Constants ---
const COLOR = {
  clear: [0, 0, 0, 0],
  black: [0, 0, 0, 255],
  white: [255, 255, 255, 255],
  red: [255, 0, 0, 255],
  green: [0, 255, 0, 255],
  blue: [0, 0, 255, 255],
  yellow: [255, 255, 0, 255],
  magenta: [255, 0, 255, 255],
  cyan: [0, 255, 255, 255],
}

// --- Float ---

function clamp(value, minVal, maxVal) {
  return Math.max(minVal, Math.min(maxVal, value));
}

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

function max(a, b) {
  return Math.max(a, b);
}

function min(a, b) {
  return Math.min(a, b);
}

function sign(a) {
  return Math.sign(a);
}

function rand(minInclusive, maxNonInclusive) {
  return Math.floor(Math.random() * (maxNonInclusive - minInclusive) + minInclusive);
}

function randf(minInclusive, maxInclusive) {
  return Math.random() * (maxInclusive - minInclusive) + minInclusive;
}

// --- Vectors ---

function length([x, y, z])
{
  if (y === undefined) return x;
  if (z === undefined) return Math.hypot(x, y);
  else return Math.hypot(x, y, z);
}

function scale([x, y, z], factor) {
  if  (isNaN(z)) return [x * factor, y * factor];
  return [x * factor, y * factor, z * factor];
}

function dot(a, b) {
  let sum = 0;
  const len = Math.min(a.length, b.length);
  for (let i = 0; i < len; i++) {
    sum += a[i] * b[i];
  }
  return sum;
}

function lerp(a, b, t){
  if (isVector3(a) && isVector3(b))
    return lerp3(a, b, t);
  else
    return lerp2(a, b, t);
}

function abs(a, b, t){
  if (isVector3(a) && isVector3(b))
    return abs3(a, b, t);
  else
    return abs2(a, b, t);
}

function sqrt(a){
  if (isVector3(a)) return sqrt3(a);
  else if (a instanceof Array) return sqrt2(a);
  else Math.sqrt(a);
}

function distance(p1, p2) {
  if (isVector3(p1) && isVector3(p2))
    return distance3(p1, p2);
  else
    return distance2(p1, p2);
}

function add2(a, b) {
  if (isVector3(a) && isVector3(b))
    return add3(a, b);
  else
    return add2(a, b);
}

function subtract2(a, b) {
  if (isVector3(a) && isVector3(b))
    return subtract3(a, b);
  else
    return subtract2(a, b);
}

// --- Vector2 ---

function lerp2(a, b, t) {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t
  ];
}

function abs2(a) {
  return [Math.abs(a[0]), Math.abs(a[1])];
}

function sqrt2(a) {
  return [Math.sqrt(a[0]), Math.sqrt(a[1])];
}

function distance2(p1, p2) {
  const dx = p1[0] - p2[0];
  const dy = p1[1] - p2[1];
  return Math.hypot(dx, dy);
}

function add2(a, b) {
  return [a[0] + b[0], a[1] + b[1]];
}

function subtract2(a, b) {
  return [a[0] - b[0], a[1] - b[1]];
}

// --- Vector 3 ---

function lerp3(a, b, t) {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t
  ];
}

function abs3(a) {
  return [Math.abs(a[0]), Math.abs(a[1]), Math.abs(a[2])];
}

function sqrt3(a) {
  return [Math.sqrt(a[0]), Math.sqrt(a[1]), Math.sqrt(a[2])];
}

function distance3(p1, p2) {
  const dx = p1[0] - p2[0];
  const dy = p1[1] - p2[1];
  const dz = p1[2] - p2[2];
  return Math.hypot(dx, dy, dz);
}

function add3(a, b) {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
}

function subtract3(a, b) {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}

// --- Conversions ---
function v2to3(v) {
  return [v[0], v[1], 0];
}

function v3to2(v) {
  return [v[0], v[1]];
}

//Color Space Conversions
function rgbToHsv(rgb) {
  const r = rgb[0] / 255;
  const g = rgb[1] / 255;
  const b = rgb[2] / 255;

  const maxVal = Math.max(r, g, b);
  const minVal = Math.min(r, g, b);
  const d = maxVal - minVal;

  let h = 0;
  const s = maxVal === 0 ? 0 : d / maxVal;
  const v = maxVal;

  if (maxVal !== minVal) {
    switch (maxVal) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h *= 60;
  }

  return [h, s, v];
}

function hsvToRgb(hsv) {
  const h = (hsv[0] % 360 + 360) % 360;
  const s = clamp01(hsv[1]);
  const v = clamp01(hsv[2]);

  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;

  let rPrime = 0, gPrime = 0, bPrime = 0;
  if (h >= 0 && h < 60) {
    rPrime = c; gPrime = x; bPrime = 0;
  } else if (h >= 60 && h < 120) {
    rPrime = x; gPrime = c; bPrime = 0;
  } else if (h >= 120 && h < 180) {
    rPrime = 0; gPrime = c; bPrime = x;
  } else if (h >= 180 && h < 240) {
    rPrime = 0; gPrime = x; bPrime = c;
  } else if (h >= 240 && h < 300) {
    rPrime = x; gPrime = 0; bPrime = c;
  } else {
    rPrime = c; gPrime = 0; bPrime = x;
  }

  return [
    Math.round((rPrime + m) * 255),
    Math.round((gPrime + m) * 255),
    Math.round((bPrime + m) * 255)
  ];
}

// --- Utilities ---

function isVector3(array){
  return array.length === 3;
}

function isNumber(value){
  return (typeof value) === 'number';
}

function isNaN(value){
  return (value === undefined) || (Number.isNaN(value));
}

function sdf(value){
  const BLUR = Math.min(size.min / 16, 16);

  if (value > BLUR)
    return COLOR.clear;

  let alpha = 255;
  const av = Math.abs(value);

  if ((value > 0) && (av <= BLUR))
  {
    const norm = av / BLUR;
    alpha = (1 - norm) * 255;
  }

  return [...hsvToRgb([av / size.min * 180, 1, 1]), alpha];
}