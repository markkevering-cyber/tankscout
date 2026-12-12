// Copies the game (repo-root index.html, fully self-contained) into www/ for the app,
// and injects a tiny bridge so the game's vibration uses native haptics on Android.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const src = new URL("../../index.html", import.meta.url);
let html = readFileSync(src, "utf8");
const bridge = `<script>(function(){window.__tsApp=true;try{var H=function(){return window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.Haptics};var nv=navigator.vibrate&&navigator.vibrate.bind(navigator);navigator.vibrate=function(p){var h=H();if(!h)return nv?nv(p):false;var ms=Array.isArray(p)?p.filter(function(_,i){return i%2===0}).reduce(function(a,b){return a+b},0):(+p||0);if(ms>0)h.vibrate({duration:Math.min(ms,400)});return true}}catch(e){}})();</script>`;
html = html.replace(/<head([^>]*)>/i, (m) => m + bridge);
mkdirSync(new URL("../www/", import.meta.url), { recursive: true });
writeFileSync(new URL("../www/index.html", import.meta.url), html);
console.log("www/index.html ready", html.length, "bytes");
