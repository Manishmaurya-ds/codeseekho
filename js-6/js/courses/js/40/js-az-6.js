export default {
  id: 'js-az-6',
  title: { en: 'A to Z: Browser, device, Node.js, TypeScript, React', hi: 'A se Z: Browser, device, Node.js, TypeScript, React' },
  blocks: [
    { h: { en: 'Network', hi: 'Network' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`fetch\` \`Request\` \`Response\` \`Headers\` \`ok\` \`status\` \`json\` \`text\` \`blob\` \`arrayBuffer\` \`formData\` \`clone\` | ask a server | [Talk to a server: fetch, GET and POST](#/c/js/js-br-fetch), [The page: commands hardly anybody uses](#/c/js/js-rare-dom) |
| \`AbortController\` \`AbortSignal\` \`timeout\` \`any\` | break off | [Fetch for professionals: loading, errors, cancel, retry](#/c/js/js-br-fetch-real), [Remember things: localStorage, sessionStorage, cookies](#/c/js/js-br-storage) |
| \`WebSocket\` \`EventSource\` \`sendBeacon\` \`BroadcastChannel\` | live connections | [Live: WebSocket, server-sent events, polling](#/c/js/js-br-live), [Who visits my website? (like Google Analytics)](#/c/js/js-big-stats) |
| \`URL\` \`URLSearchParams\` \`searchParams\` \`hostname\` \`pathname\` \`hash\` \`canParse\` | addresses | [The address: URL, URLSearchParams, history](#/c/js/js-br-url) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`fetch\` \`Request\` \`Response\` \`Headers\` \`ok\` \`status\` \`json\` \`text\` \`blob\` \`arrayBuffer\` \`formData\` \`clone\` | server se poochho | [Server se baat: fetch, GET aur POST](#/c/js/js-br-fetch), [Page: commands jo shayad hi koi use kare](#/c/js/js-rare-dom) |
| \`AbortController\` \`AbortSignal\` \`timeout\` \`any\` | beech mein roko | [Professionals ka fetch: loading, errors, cancel, retry](#/c/js/js-br-fetch-real), [Yaad rakhna: localStorage, sessionStorage, cookies](#/c/js/js-br-storage) |
| \`WebSocket\` \`EventSource\` \`sendBeacon\` \`BroadcastChannel\` | live connections | [Live: WebSocket, server-sent events, polling](#/c/js/js-br-live), [Meri website kaun dekhta hai? (Google Analytics jaisa)](#/c/js/js-big-stats) |
| \`URL\` \`URLSearchParams\` \`searchParams\` \`hostname\` \`pathname\` \`hash\` \`canParse\` | addresses | [Address: URL, URLSearchParams, history](#/c/js/js-br-url) |` },
    { h: { en: 'Save', hi: 'Save' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`localStorage\` \`sessionStorage\` \`getItem\` \`setItem\` \`removeItem\` | small texts | [Remember things: localStorage, sessionStorage, cookies](#/c/js/js-br-storage) |
| \`indexedDB\` \`transaction\` \`objectStore\` \`cursor\` | a real database | [IndexedDB: a real database in the browser](#/c/js/js-br-idb), [Test 8: the page](#/c/js/js-ft-8) |
| \`cookie\` \`cookieStore\` \`caches\` | cookies, saved answers | [Remember things: localStorage, sessionStorage, cookies](#/c/js/js-br-storage), [The device: everything a page may ask for](#/c/js/js-rare-device) |
| \`showOpenFilePicker\` \`showSaveFilePicker\` \`FileReader\` \`Blob\` \`File\` \`createObjectURL\` | files | [The device: everything a page may ask for](#/c/js/js-rare-device), [Web Workers: work in the background](#/c/js/js-br-worker) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`localStorage\` \`sessionStorage\` \`getItem\` \`setItem\` \`removeItem\` | chhote texts | [Yaad rakhna: localStorage, sessionStorage, cookies](#/c/js/js-br-storage) |
| \`indexedDB\` \`transaction\` \`objectStore\` \`cursor\` | asli database | [IndexedDB: browser mein asli database](#/c/js/js-br-idb), [Test 8: page](#/c/js/js-ft-8) |
| \`cookie\` \`cookieStore\` \`caches\` | cookies, saved jawab | [Yaad rakhna: localStorage, sessionStorage, cookies](#/c/js/js-br-storage), [Device: page kya-kya maang sakta hai](#/c/js/js-rare-device) |
| \`showOpenFilePicker\` \`showSaveFilePicker\` \`FileReader\` \`Blob\` \`File\` \`createObjectURL\` | files | [Device: page kya-kya maang sakta hai](#/c/js/js-rare-device), [Web Workers: background mein kaam](#/c/js/js-br-worker) |` },
    { h: { en: 'Watch and wait', hi: 'Dekho aur ruko' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`IntersectionObserver\` \`ResizeObserver\` \`MutationObserver\` \`PerformanceObserver\` \`ReportingObserver\` | tell when something changes | [Observers: seen, resized, changed](#/c/js/js-br-observe), [The device: everything a page may ask for](#/c/js/js-rare-device) |
| \`requestAnimationFrame\` \`cancelAnimationFrame\` \`requestIdleCallback\` | the right moment | [Smooth work: requestAnimationFrame, performance](#/c/js/js-br-time), [The page: commands hardly anybody uses](#/c/js/js-rare-dom) |
| \`performance\` \`mark\` \`measure\` \`now\` | measure time | [Smooth work: requestAnimationFrame, performance](#/c/js/js-br-time) |
| \`matchMedia\` \`getComputedStyle\` | ask the CSS | [Clipboard, share, full screen, vibration …](#/c/js/js-br-clip), [Classes and styles](#/c/js/js-dom-classes) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`IntersectionObserver\` \`ResizeObserver\` \`MutationObserver\` \`PerformanceObserver\` \`ReportingObserver\` | badalne par bataye | [Observers: dikha, size badla, content badla](#/c/js/js-br-observe), [Device: page kya-kya maang sakta hai](#/c/js/js-rare-device) |
| \`requestAnimationFrame\` \`cancelAnimationFrame\` \`requestIdleCallback\` | sahi pal | [Smooth kaam: requestAnimationFrame, performance](#/c/js/js-br-time), [Page: commands jo shayad hi koi use kare](#/c/js/js-rare-dom) |
| \`performance\` \`mark\` \`measure\` \`now\` | time naapo | [Smooth kaam: requestAnimationFrame, performance](#/c/js/js-br-time) |
| \`matchMedia\` \`getComputedStyle\` | CSS se poochho | [Clipboard, share, full screen, vibration …](#/c/js/js-br-clip), [Classes aur styles](#/c/js/js-dom-classes) |` },
    { h: { en: 'Show and move', hi: 'Dikhao aur hilao' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`animate\` \`startViewTransition\` \`getAnimations\` | motion | [Animate elements: Web Animations](#/c/js/js-cv-waapi), [Clipboard, share, full screen, vibration …](#/c/js/js-br-clip) |
| \`getContext\` \`fillRect\` \`strokeRect\` \`clearRect\` \`beginPath\` \`moveTo\` \`lineTo\` \`arc\` \`bezierCurveTo\` \`quadraticCurveTo\` \`roundRect\` \`ellipse\` \`fill\` \`stroke\` \`clip\` | canvas: draw | [Canvas: draw with pixels](#/c/js/js-cv-shapes), [SVG: draw with elements](#/c/js/js-cv-svg) |
| \`fillStyle\` \`strokeStyle\` \`lineWidth\` \`createLinearGradient\` \`createRadialGradient\` \`createConicGradient\` \`createPattern\` \`shadowBlur\` \`filter\` \`globalAlpha\` \`globalCompositeOperation\` | canvas: colours | [Pixels, pictures, transformations](#/c/js/js-cv-pixels), [Canvas: draw with pixels](#/c/js/js-cv-shapes) |
| \`fillText\` \`measureText\` \`drawImage\` \`getImageData\` \`putImageData\` \`toDataURL\` \`toBlob\` \`save\` \`restore\` \`translate\` \`rotate\` \`scale\` | canvas: text, pictures, turning | [Pixels, pictures, transformations](#/c/js/js-cv-pixels), [Canvas: draw with pixels](#/c/js/js-cv-shapes) |
| \`showModal\` \`showPopover\` \`togglePopover\` \`requestFullscreen\` \`requestPictureInPicture\` | windows and layers | [Windows, popovers and toasts](#/c/js/js-br-dialog), [Clipboard, share, full screen, vibration …](#/c/js/js-br-clip) |
| \`Path2D\` \`OffscreenCanvas\` \`WebGL\` \`WebGPU\` | faster drawing | [WebGL and WebGPU: the graphics card itself](#/c/js/js-rare-gpu), [Practice 2: draw exactly](#/c/js/js-cv-more) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`animate\` \`startViewTransition\` \`getAnimations\` | motion | [Elements animate karo: Web Animations](#/c/js/js-cv-waapi), [Clipboard, share, full screen, vibration …](#/c/js/js-br-clip) |
| \`getContext\` \`fillRect\` \`strokeRect\` \`clearRect\` \`beginPath\` \`moveTo\` \`lineTo\` \`arc\` \`bezierCurveTo\` \`quadraticCurveTo\` \`roundRect\` \`ellipse\` \`fill\` \`stroke\` \`clip\` | canvas: draw | [Canvas: pixels se drawing](#/c/js/js-cv-shapes), [SVG: elements se drawing](#/c/js/js-cv-svg) |
| \`fillStyle\` \`strokeStyle\` \`lineWidth\` \`createLinearGradient\` \`createRadialGradient\` \`createConicGradient\` \`createPattern\` \`shadowBlur\` \`filter\` \`globalAlpha\` \`globalCompositeOperation\` | canvas: rang | [Pixels, pictures, transformations](#/c/js/js-cv-pixels), [Canvas: pixels se drawing](#/c/js/js-cv-shapes) |
| \`fillText\` \`measureText\` \`drawImage\` \`getImageData\` \`putImageData\` \`toDataURL\` \`toBlob\` \`save\` \`restore\` \`translate\` \`rotate\` \`scale\` | canvas: text, pictures, ghumana | [Pixels, pictures, transformations](#/c/js/js-cv-pixels), [Canvas: pixels se drawing](#/c/js/js-cv-shapes) |
| \`showModal\` \`showPopover\` \`togglePopover\` \`requestFullscreen\` \`requestPictureInPicture\` | windows aur layers | [Windows, popovers aur toasts](#/c/js/js-br-dialog), [Clipboard, share, full screen, vibration …](#/c/js/js-br-clip) |
| \`Path2D\` \`OffscreenCanvas\` \`WebGL\` \`WebGPU\` | tez drawing | [WebGL aur WebGPU: graphics card khud](#/c/js/js-rare-gpu), [Practice 2: theek-theek draw karo](#/c/js/js-cv-more) |` },
    { h: { en: 'Things of the device', hi: 'Device ki cheezein' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`clipboard\` \`share\` \`vibrate\` \`geolocation\` \`Notification\` \`permissions\` \`wakeLock\` \`getBattery\` | clipboard, share, place, messages … | [Clipboard, share, full screen, vibration …](#/c/js/js-br-clip), [The device: everything a page may ask for](#/c/js/js-rare-device) |
| \`getUserMedia\` \`getDisplayMedia\` \`MediaRecorder\` \`AudioContext\` \`OscillatorNode\` \`AnalyserNode\` \`speechSynthesis\` \`SpeechRecognition\` | camera, sound, speech | [Sound, speech, camera](#/c/js/js-br-sound), [Clipboard, share, full screen, vibration …](#/c/js/js-br-clip) |
| \`onLine\` \`connection\` \`language\` \`languages\` \`userAgentData\` \`hardwareConcurrency\` \`deviceMemory\` | what the device tells | [The device: everything a page may ask for](#/c/js/js-rare-device), [Clipboard, share, full screen, vibration …](#/c/js/js-br-clip) |
| \`crypto\` \`getRandomValues\` \`randomUUID\` \`subtle\` \`digest\` | safe random, encryption | [Smooth work: requestAnimationFrame, performance](#/c/js/js-br-time) |
| \`Worker\` \`SharedWorker\` \`serviceWorker\` \`postMessage\` \`importScripts\` | work beside the page | [Web Workers: work in the background](#/c/js/js-br-worker), [Offline and on the home screen: PWA](#/c/js/js-br-pwa) |
| \`customElements\` \`connectedCallback\` \`attributeChangedCallback\` \`observedAttributes\` \`ElementInternals\` | own HTML elements | [Web components: your own HTML tags](#/c/js/js-br-component), [The device: everything a page may ask for](#/c/js/js-rare-device) |
| \`Gamepad\` \`DeviceOrientationEvent\` \`bluetooth\` \`usb\` \`serial\` \`hid\` \`NDEFReader\` \`BarcodeDetector\` \`EyeDropper\` | special devices | [The device: everything a page may ask for](#/c/js/js-rare-device), [Clipboard, share, full screen, vibration …](#/c/js/js-br-clip) |
| \`history\` \`pushState\` \`replaceState\` \`back\` \`location\` \`reload\` \`assign\` \`navigation\` | addresses without a reload | [The address: URL, URLSearchParams, history](#/c/js/js-br-url), [Speed drills: the page](#/c/js/js-dr-dom) |
| \`console\` \`log\` \`warn\` \`error\` \`table\` \`group\` \`time\` \`trace\` \`assert\` \`count\` \`dir\` | the developer's window | [The address: URL, URLSearchParams, history](#/c/js/js-br-url), [The console can do more](#/c/js/js-console-more) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`clipboard\` \`share\` \`vibrate\` \`geolocation\` \`Notification\` \`permissions\` \`wakeLock\` \`getBattery\` | clipboard, share, jagah, messages … | [Clipboard, share, full screen, vibration …](#/c/js/js-br-clip), [Device: page kya-kya maang sakta hai](#/c/js/js-rare-device) |
| \`getUserMedia\` \`getDisplayMedia\` \`MediaRecorder\` \`AudioContext\` \`OscillatorNode\` \`AnalyserNode\` \`speechSynthesis\` \`SpeechRecognition\` | camera, sound, bolna | [Awaaz, bolna, camera](#/c/js/js-br-sound), [Clipboard, share, full screen, vibration …](#/c/js/js-br-clip) |
| \`onLine\` \`connection\` \`language\` \`languages\` \`userAgentData\` \`hardwareConcurrency\` \`deviceMemory\` | device kya batata hai | [Device: page kya-kya maang sakta hai](#/c/js/js-rare-device), [Clipboard, share, full screen, vibration …](#/c/js/js-br-clip) |
| \`crypto\` \`getRandomValues\` \`randomUUID\` \`subtle\` \`digest\` | safe random, encryption | [Smooth kaam: requestAnimationFrame, performance](#/c/js/js-br-time) |
| \`Worker\` \`SharedWorker\` \`serviceWorker\` \`postMessage\` \`importScripts\` | page ke bagal mein kaam | [Web Workers: background mein kaam](#/c/js/js-br-worker), [Offline aur home screen par: PWA](#/c/js/js-br-pwa) |
| \`customElements\` \`connectedCallback\` \`attributeChangedCallback\` \`observedAttributes\` \`ElementInternals\` | apne HTML elements | [Web components: apne HTML tags](#/c/js/js-br-component), [Device: page kya-kya maang sakta hai](#/c/js/js-rare-device) |
| \`Gamepad\` \`DeviceOrientationEvent\` \`bluetooth\` \`usb\` \`serial\` \`hid\` \`NDEFReader\` \`BarcodeDetector\` \`EyeDropper\` | special devices | [Device: page kya-kya maang sakta hai](#/c/js/js-rare-device), [Clipboard, share, full screen, vibration …](#/c/js/js-br-clip) |
| \`history\` \`pushState\` \`replaceState\` \`back\` \`location\` \`reload\` \`assign\` \`navigation\` | bina reload address | [Address: URL, URLSearchParams, history](#/c/js/js-br-url), [Speed drills: page](#/c/js/js-dr-dom) |
| \`console\` \`log\` \`warn\` \`error\` \`table\` \`group\` \`time\` \`trace\` \`assert\` \`count\` \`dir\` | developer ki window | [Address: URL, URLSearchParams, history](#/c/js/js-br-url), [Console aur bhi bahut kuch karta hai](#/c/js/js-console-more) |` },
    { h: { en: 'Node.js', hi: 'Node.js' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`readFile\` \`writeFile\` \`appendFile\` \`mkdir\` \`readdir\` \`rm\` \`rename\` \`stat\` \`watch\` | files (\`node:fs\`) | [Files: read, write, folders](#/c/js/js-nd-files), [What Node.js is](#/c/js/js-nd-start) |
| \`join\` \`resolve\` \`basename\` \`extname\` \`dirname\` | paths (\`node:path\`) | [Node, React and Vue: the missing names](#/c/js/js-rare-stack), [Files: read, write, folders](#/c/js/js-nd-files) |
| \`createServer\` \`listen\` \`writeHead\` \`end\` | a server (\`node:http\`) | [A web server without any library](#/c/js/js-nd-http), [Express: routes, params, JSON](#/c/js/js-nd-express) |
| \`process\` \`argv\` \`env\` \`exit\` \`cwd\` | the running program | [What Node.js is](#/c/js/js-nd-start) |
| \`Buffer\` \`pipeline\` \`Readable\` \`Writable\` \`Transform\` \`EventEmitter\` | bytes, streams, events | [Events, streams, timers](#/c/js/js-nd-events), [Login, passwords, tokens](#/c/js/js-nd-auth) |
| \`scrypt\` \`randomBytes\` \`createHash\` \`timingSafeEqual\` | passwords (\`node:crypto\`) | [Node, React and Vue: the missing names](#/c/js/js-rare-stack), [Login, passwords, tokens](#/c/js/js-nd-auth) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`readFile\` \`writeFile\` \`appendFile\` \`mkdir\` \`readdir\` \`rm\` \`rename\` \`stat\` \`watch\` | files (\`node:fs\`) | [Files: padhna, likhna, folders](#/c/js/js-nd-files), [Node.js kya hai](#/c/js/js-nd-start) |
| \`join\` \`resolve\` \`basename\` \`extname\` \`dirname\` | paths (\`node:path\`) | [Node, React aur Vue: bache hue naam](#/c/js/js-rare-stack), [Files: padhna, likhna, folders](#/c/js/js-nd-files) |
| \`createServer\` \`listen\` \`writeHead\` \`end\` | server (\`node:http\`) | [Bina library web server](#/c/js/js-nd-http), [Express: routes, params, JSON](#/c/js/js-nd-express) |
| \`process\` \`argv\` \`env\` \`exit\` \`cwd\` | chalta program | [Node.js kya hai](#/c/js/js-nd-start) |
| \`Buffer\` \`pipeline\` \`Readable\` \`Writable\` \`Transform\` \`EventEmitter\` | bytes, streams, events | [Events, streams, timers](#/c/js/js-nd-events), [Login, passwords, tokens](#/c/js/js-nd-auth) |
| \`scrypt\` \`randomBytes\` \`createHash\` \`timingSafeEqual\` | passwords (\`node:crypto\`) | [Node, React aur Vue: bache hue naam](#/c/js/js-rare-stack), [Login, passwords, tokens](#/c/js/js-nd-auth) |` },
    { h: { en: 'TypeScript', hi: 'TypeScript' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`type\` \`interface\` \`enum\` \`namespace\` \`declare\` \`readonly\` \`keyof\` \`infer\` \`satisfies\` \`as\` \`never\` \`unknown\` \`any\` | words of types | [Make types from types](#/c/js/js-ts-utility), [For professionals: mapped, conditional, template types](#/c/js/js-ts-advanced) |
| \`Partial\` \`Required\` \`Readonly\` \`Pick\` \`Omit\` \`Record\` \`Exclude\` \`Extract\` \`NonNullable\` \`ReturnType\` \`Parameters\` \`Awaited\` | ready-made helpers | [Make types from types](#/c/js/js-ts-utility), [Practice: twenty typed functions](#/c/js/js-ts-practice) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`type\` \`interface\` \`enum\` \`namespace\` \`declare\` \`readonly\` \`keyof\` \`infer\` \`satisfies\` \`as\` \`never\` \`unknown\` \`any\` | types ke words | [Types se types banao](#/c/js/js-ts-utility), [Professionals ke liye: mapped, conditional, template types](#/c/js/js-ts-advanced) |
| \`Partial\` \`Required\` \`Readonly\` \`Pick\` \`Omit\` \`Record\` \`Exclude\` \`Extract\` \`NonNullable\` \`ReturnType\` \`Parameters\` \`Awaited\` | bane-banaye helpers | [Types se types banao](#/c/js/js-ts-utility), [Practice: bees typed functions](#/c/js/js-ts-practice) |` },
    { h: { en: 'React and Vue', hi: 'React aur Vue' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`useState\` \`useEffect\` \`useRef\` \`useMemo\` \`useCallback\` \`useReducer\` \`useContext\` \`useId\` \`useTransition\` \`useDeferredValue\` \`useOptimistic\` \`useActionState\` | React hooks | [More hooks: reducer, context, memo, your own](#/c/js/js-re-hooks), [Effects and refs: talk to the outside world](#/c/js/js-re-effects) |
| \`createRoot\` \`createContext\` \`memo\` \`lazy\` \`Suspense\` \`Fragment\` | React tools | [Node, React and Vue: the missing names](#/c/js/js-rare-stack), [More hooks: reducer, context, memo, your own](#/c/js/js-re-hooks) |
| \`ref\` \`reactive\` \`computed\` \`watch\` \`watchEffect\` \`onMounted\` \`defineProps\` \`defineEmits\` | Vue | [Vue: the friendly one](#/c/js/js-vu-start), [Node, React and Vue: the missing names](#/c/js/js-rare-stack) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`useState\` \`useEffect\` \`useRef\` \`useMemo\` \`useCallback\` \`useReducer\` \`useContext\` \`useId\` \`useTransition\` \`useDeferredValue\` \`useOptimistic\` \`useActionState\` | React hooks | [Aur hooks: reducer, context, memo, apne](#/c/js/js-re-hooks), [Effects aur refs: bahar ki duniya se baat](#/c/js/js-re-effects) |
| \`createRoot\` \`createContext\` \`memo\` \`lazy\` \`Suspense\` \`Fragment\` | React tools | [Node, React aur Vue: bache hue naam](#/c/js/js-rare-stack), [Aur hooks: reducer, context, memo, apne](#/c/js/js-re-hooks) |
| \`ref\` \`reactive\` \`computed\` \`watch\` \`watchEffect\` \`onMounted\` \`defineProps\` \`defineEmits\` | Vue | [Vue: dost jaisa](#/c/js/js-vu-start), [Node, React aur Vue: bache hue naam](#/c/js/js-rare-stack) |` },
  ],
};
