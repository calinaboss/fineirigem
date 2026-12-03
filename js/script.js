const TIMERS = [{"id":"inizio","target":"September 14, 2026 08:15:00"},{"id":"fine","target":"June 12, 2027 12:25:00"},{"id":"gta","target":"November 19, 2026 19:00:00"},{"id":"blackfriday","target":"November 27, 2026 00:00:00"},{"id":"cybermonday","target":"November 30, 2026 00:00:00"},{"id":"geminidi","target":"December 14, 2026 02:00:00"},{"id":"inverno","target":"December 21, 2026 21:50:00"},{"id":"vacanze-natale","target":"December 23, 2026 13:00:00"},{"id":"natale","target":"December 25, 2026 00:00:00"},{"id":"santostefano","target":"December 26, 2026 00:00:00"},{"id":"silvestro26","target":"December 31, 2026 23:59:59"},{"id":"2027","target":"January 1, 2027 00:00:00"},{"id":"epifania","target":"January 6, 2027 00:00:00"},{"id":"carnevale","target":"February 9, 2027 00:00:00"},{"id":"sanvalentino","target":"February 14, 2027 00:00:00"},{"id":"superbowl","target":"February 14, 2027 00:30:00"},{"id":"bepicolombo","target":"March 14, 2027 00:00:00"},{"id":"festapapa","target":"March 19, 2027 00:00:00"},{"id":"primavera","target":"March 20, 2027 21:24:00"},{"id":"oralegale","target":"March 28, 2027 02:00:00"},{"id":"pasqua","target":"March 28, 2027 00:00:00"},{"id":"pasquetta","target":"March 29, 2027 00:00:00"},{"id":"pesceaprile","target":"April 1, 2027 00:00:00"},{"id":"earthday","target":"April 22, 2027 00:00:00"},{"id":"liberazione","target":"April 25, 2027 00:00:00"},{"id":"lavoro","target":"May 1, 2027 00:00:00"},{"id":"romannasa","target":"May 1, 2027 00:00:00"},{"id":"festamamma","target":"May 9, 2027 00:00:00"},{"id":"repubblica","target":"June 2, 2027 00:00:00"},{"id":"champions27","target":"June 5, 2027 21:00:00"},{"id":"maturita","target":"June 16, 2027 08:30:00"},{"id":"estate","target":"June 21, 2027 16:00:00"},{"id":"wimbledon","target":"June 28, 2027 12:00:00"},{"id":"grecia","target":"July 1, 2027 00:00:00"},{"id":"eclissi","target":"August 2, 2027 00:00:00"},{"id":"sanlorenzo","target":"August 10, 2027 22:00:00"},{"id":"perseidi","target":"August 12, 2027 21:00:00"},{"id":"ferragosto","target":"August 15, 2027 00:00:00"},{"id":"seriea27","target":"August 21, 2027 18:00:00"},{"id":"f1monza","target":"September 5, 2027 15:00:00"},{"id":"autunno","target":"September 23, 2027 07:01:00"},{"id":"rugby27","target":"October 1, 2027 00:00:00"},{"id":"witcher4","target":"October 1, 2027 00:00:00"},{"id":"festanonni","target":"October 2, 2027 00:00:00"},{"id":"encke","target":"October 25, 2027 00:00:00"},{"id":"halloween","target":"October 31, 2027 00:00:00"},{"id":"morti","target":"November 2, 2027 00:00:00"},{"id":"tes6","target":"November 15, 2027 00:00:00"},{"id":"immacolata","target":"December 8, 2027 00:00:00"},{"id":"silvestro27","target":"December 31, 2027 23:59:59"},{"id":"2028","target":"January 1, 2028 00:00:00"},{"id":"eclissi28","target":"January 26, 2028 16:00:00"},{"id":"bisestile","target":"February 29, 2028 00:00:00"},{"id":"primavera28","target":"March 20, 2028 03:17:00"},{"id":"pasqua28","target":"April 16, 2028 00:00:00"},{"id":"champions28","target":"May 27, 2028 21:00:00"},{"id":"euro2028","target":"June 9, 2028 00:00:00"},{"id":"estate28","target":"June 20, 2028 22:01:00"},{"id":"dragonfly","target":"July 1, 2028 00:00:00"},{"id":"olimpiadi","target":"July 14, 2028 00:00:00"},{"id":"paralimpiadi","target":"August 15, 2028 00:00:00"},{"id":"inverno28","target":"December 21, 2028 15:19:00"},{"id":"eclissilunare","target":"December 31, 2028 17:00:00"},{"id":"silvestro28","target":"December 31, 2028 23:59:59"},{"id":"2029","target":"January 1, 2029 00:00:00"},{"id":"apophis","target":"April 13, 2029 21:46:00"},{"id":"avatar4","target":"December 21, 2029 00:00:00"},{"id":"2030","target":"January 1, 2030 00:00:00"},{"id":"olimpiadi-inv","target":"February 8, 2030 00:00:00"},{"id":"mondiali","target":"June 8, 2030 00:00:00"},{"id":"expo","target":"October 1, 2030 00:00:00"},{"id":"agenda2030","target":"December 31, 2030 23:59:59"},{"id":"2031","target":"January 1, 2031 00:00:00"},{"id":"juicegiove","target":"July 1, 2031 00:00:00"},{"id":"avatar5","target":"December 19, 2031 00:00:00"},{"id":"ponte","target":"January 1, 2032 00:00:00"},{"id":"brisbane","target":"July 23, 2032 00:00:00"},{"id":"transitomercurio","target":"November 13, 2032 07:00:00"},{"id":"yr4","target":"December 22, 2032 00:00:00"},{"id":"2033","target":"January 1, 2033 00:00:00"},{"id":"eclissi34","target":"March 20, 2034 10:18:00"},{"id":"mondiali34","target":"June 1, 2034 00:00:00"},{"id":"superluna","target":"November 25, 2034 00:00:00"},{"id":"lisaesa","target":"January 1, 2035 00:00:00"},{"id":"marte","target":"January 1, 2035 00:00:00"},{"id":"2036","target":"January 1, 2036 00:00:00"},{"id":"2037","target":"January 1, 2037 00:00:00"},{"id":"2038","target":"January 1, 2038 00:00:00"},{"id":"y2k38","target":"January 19, 2038 03:14:07"},{"id":"2039","target":"January 1, 2039 00:00:00"},{"id":"2040","target":"January 1, 2040 00:00:00"},{"id":"congiunzione40","target":"October 31, 2040 00:00:00"},{"id":"eclissi44","target":"August 23, 2044 00:00:00"},{"id":"2045","target":"January 1, 2045 00:00:00"},{"id":"secondaguerra","target":"September 2, 2045 00:00:00"},{"id":"bicentenariorep","target":"June 2, 2046 00:00:00"},{"id":"2050","target":"January 1, 2050 00:00:00"},{"id":"2060","target":"January 1, 2060 00:00:00"},{"id":"bicentenariounita","target":"March 17, 2061 00:00:00"},{"id":"halley","target":"July 28, 2061 00:00:00"},{"id":"centenarioapollo","target":"July 20, 2069 20:17:00"},{"id":"2077","target":"January 1, 2077 00:00:00"},{"id":"2080","target":"January 1, 2080 00:00:00"},{"id":"eclissi90","target":"September 23, 2090 17:00:00"},{"id":"2099","target":"January 1, 2099 00:00:00"},{"id":"2100","target":"January 1, 2100 00:00:00"},{"id":"fine21secolo","target":"December 31, 2100 23:59:59"},{"id":"22secolo","target":"January 1, 2101 00:00:00"},{"id":"transitovenere","target":"December 11, 2117 00:00:00"},{"id":"swifttuttle","target":"July 11, 2126 00:00:00"},{"id":"2500","target":"January 1, 2500 00:00:00"},{"id":"3000","target":"January 1, 3000 00:00:00"}].map(item => ({ id: item.id, target: new Date(item.target).getTime() }));

function calcolaTempo(target) {
    const adesso = new Date().getTime();
    const diff = target - adesso;
    if (diff <= 0) {
        return { giorni: '00', ore: '00', minuti: '00', secondi: '00', finito: true };
    }
    const g = Math.floor(diff / (1000 * 60 * 60 * 24));
    const o = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);
    return {
        giorni: g.toString().padStart(2, '0'),
        ore: o.toString().padStart(2, '0'),
        minuti: m.toString().padStart(2, '0'),
        secondi: s.toString().padStart(2, '0'),
        finito: false
    };
}

function aggiornaTimer(prefix, target) {
    const t = calcolaTempo(target);
    const container = document.getElementById(`timer-${prefix}`);
    if (!container) return;

    if (t.finito) {
        container.innerHTML = "<div style='grid-column: span 4; font-size: 24px; font-weight: 900; text-align: center; color: #4c7af7;'>raggiunto</div>";
    } else {
        const giorniEl = document.getElementById(`giorni-${prefix}`);
        const oreEl = document.getElementById(`ore-${prefix}`);
        const minutiEl = document.getElementById(`minuti-${prefix}`);
        const secondiEl = document.getElementById(`secondi-${prefix}`);

        if (giorniEl) giorniEl.innerText = t.giorni;
        if (oreEl) oreEl.innerText = t.ore;       
        if (minutiEl) minutiEl.innerText = t.minuti;
        if (secondiEl) secondiEl.innerText = t.secondi;
    }
}

function aggiornaMondo() {    
    const adesso = new Date();
    const fineAnno = new Date(adesso.getFullYear(), 11, 31, 23, 59, 59).getTime(); 
    const diff = fineAnno - adesso.getTime();   
    const g = Math.floor(diff / (1000 * 60 * 60 * 24));
    const o = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);
    
    const anniEl = document.getElementById('anni-mondo');
    const giorniEl = document.getElementById('giorni-mondo');
    const oreEl = document.getElementById('ore-mondo');
    const secondiEl = document.getElementById('secondi-mondo');

    if (anniEl) anniEl.innerText = "5 Mld";
    if (giorniEl) giorniEl.innerText = g.toString().padStart(2, '0');
    if (oreEl) oreEl.innerText = o.toString().padStart(2, '0');
    if (secondiEl) secondiEl.innerText = s.toString().padStart(2, '0');
}

const dateFormatter = new Intl.DateTimeFormat('it-IT', {
    timeZone: 'Europe/Rome',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
});

function aggiornaOrologi() {
    const ora = new Date(); 
    const formatter = new Intl.DateTimeFormat('it-IT', { 
        timeZone: 'Europe/Rome', 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
    });
    const [h, m, s] = formatter.format(ora).split(':');
    const ms = ora.getMilliseconds().toString().padStart(3, '0');
    const dataTesto = dateFormatter.format(ora);

    const oreEl = document.getElementById('ore-ita');
    const minEl = document.getElementById('minuti-ita');
    const secEl = document.getElementById('secondi-ita');
    const msEl = document.getElementById('msec-ita');

    if (oreEl) oreEl.innerText = h;
    if (minEl) minEl.innerText = m;
    if (secEl) secEl.innerText = s;
    if (msEl) msEl.innerText = ms;

    const oreClasse = document.getElementById('ore-ita-classe');
    const minClasse = document.getElementById('minuti-ita-classe');
    const secClasse = document.getElementById('secondi-ita-classe');
    const msClasse = document.getElementById('msec-ita-classe');

    if (oreClasse) oreClasse.innerText = h;
    if (minClasse) minClasse.innerText = m;
    if (secClasse) secClasse.innerText = s;
    if (msClasse) msClasse.innerText = ms;

    const limOre = document.getElementById('lim-ore');
    const limMin = document.getElementById('lim-minuti');
    const limSec = document.getElementById('lim-secondi');
    const limData = document.getElementById('lim-data');

    if (limOre) limOre.innerText = h;
    if (limMin) limMin.innerText = m;
    if (limSec) limSec.innerText = s;
    if (limData) limData.innerText = dataTesto;
}

const btnApriLim = document.getElementById('btn-apri-lim');
const btnChiudiLim = document.getElementById('btn-chiudi-lim');
const limOverlay = document.getElementById('lim-overlay');

function apriLim() {
    if (limOverlay) limOverlay.classList.add('attivo');
    if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
    }
}

function chiudiLim() {
    if (limOverlay) limOverlay.classList.remove('attivo');
    if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
    }
}

if (btnApriLim) btnApriLim.addEventListener('click', apriLim);
if (btnChiudiLim) btnChiudiLim.addEventListener('click', chiudiLim);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && limOverlay && limOverlay.classList.contains('attivo')) {
        chiudiLim();
    }
});

const tabCountdown = document.getElementById('tab-countdown');
const tabClasse = document.getElementById('tab-classe');
const sezCountdown = document.getElementById('sezione-countdown');
const sezClasse = document.getElementById('sezione-classe');

function mostraSezione(sezione) {
    if (sezione === 'countdown') {
        tabCountdown.classList.add('attiva');
        tabClasse.classList.remove('attiva');
        sezCountdown.classList.add('attiva');
        sezClasse.classList.remove('attiva');
    } else {
        tabClasse.classList.add('attiva');
        tabCountdown.classList.remove('attiva');
        sezClasse.classList.add('attiva');
        sezCountdown.classList.remove('attiva');
    }
}

if (tabCountdown) tabCountdown.addEventListener('click', () => mostraSezione('countdown'));
if (tabClasse) tabClasse.addEventListener('click', () => mostraSezione('classe'));

const textareaNomi = document.getElementById('textarea-nomi');
const btnEstrai = document.getElementById('btn-estrai-alunno');
const btnReset = document.getElementById('btn-reset-alunni');
const nomeDisplay = document.getElementById('nome-estratto-display');
const statoEstrazione = document.getElementById('stato-estrazione');
const numRimastiEl = document.getElementById('num-rimasti');
const numEstrattiEl = document.getElementById('num-estratti');
const listaRimastiEl = document.getElementById('lista-rimasti');
const listaEstrattiEl = document.getElementById('lista-estratti');

let listaEstratti = [];
let isEstraendo = false;

try {
    const salvatiTesto = localStorage.getItem('finerigem_alunni_testo');
    if (salvatiTesto && textareaNomi) {
        textareaNomi.value = salvatiTesto;
    }
    const salvatiEstratti = localStorage.getItem('finerigem_alunni_estratti');
    if (salvatiEstratti) {
        listaEstratti = JSON.parse(salvatiEstratti);
    }
} catch (e) {}

function getAlunniInseriti() {
    if (!textareaNomi) return [];
    return textareaNomi.value
        .split('\n')
        .map(n => n.trim())
        .filter(n => n.length > 0);
}

function aggiornaStatoAlunni() {
    const tutti = getAlunniInseriti();
    listaEstratti = listaEstratti.filter(nome => tutti.includes(nome));
    const rimasti = tutti.filter(nome => !listaEstratti.includes(nome));

    try {
        localStorage.setItem('finerigem_alunni_testo', textareaNomi.value);
        localStorage.setItem('finerigem_alunni_estratti', JSON.stringify(listaEstratti));
    } catch (e) {}

    if (numRimastiEl) numRimastiEl.innerText = rimasti.length;
    if (numEstrattiEl) numEstrattiEl.innerText = listaEstratti.length;

    if (listaRimastiEl) {
        if (rimasti.length === 0) {
            listaRimastiEl.innerText = tutti.length === 0 ? "Nessun alunno inserito" : "Tutti gli alunni sono stati estratti!";
        } else {
            listaRimastiEl.innerText = rimasti.join(', ');
        }
    }

    if (listaEstrattiEl) {
        if (listaEstratti.length === 0) {
            listaEstrattiEl.innerText = "Nessun alunno estratto";
        } else {
            listaEstrattiEl.innerText = listaEstratti.join(', ');
        }
    }
}

if (textareaNomi) {
    textareaNomi.addEventListener('input', aggiornaStatoAlunni);
}

function estraiAlunno() {
    if (isEstraendo) return;

    const tutti = getAlunniInseriti();
    if (tutti.length === 0) {
        alert("Inserisci almeno un nome di alunno nella casella di testo.");
        return;
    }

    const rimasti = tutti.filter(nome => !listaEstratti.includes(nome));
    if (rimasti.length === 0) {
        alert("Tutti gli alunni inseriti sono stati estratti! Clicca su RESET per ricominciare.");
        return;
    }

    isEstraendo = true;
    if (btnEstrai) btnEstrai.disabled = true;
    if (statoEstrazione) statoEstrazione.innerText = "ESTRAZIONE IN CORSO...";

    const tempoInizio = Date.now();
    const durata = 2000;

    const intervalId = setInterval(() => {
        const casualeAnimazione = tutti[Math.floor(Math.random() * tutti.length)];
        if (nomeDisplay) nomeDisplay.innerText = casualeAnimazione;

        if (Date.now() - tempoInizio >= durata) {
            clearInterval(intervalId);

            const vincitore = rimasti[Math.floor(Math.random() * rimasti.length)];
            listaEstratti.push(vincitore);

            if (nomeDisplay) nomeDisplay.innerText = vincitore;
            if (statoEstrazione) statoEstrazione.innerText = "ALUNNO ESTRATTO";

            aggiornaStatoAlunni();
            isEstraendo = false;
            if (btnEstrai) btnEstrai.disabled = false;
        }
    }, 60);
}

function resetAlunni() {
    if (isEstraendo) return;
    listaEstratti = [];
    if (nomeDisplay) nomeDisplay.innerText = "---";
    if (statoEstrazione) statoEstrazione.innerText = "IN ATTESA";
    aggiornaStatoAlunni();
}

if (btnEstrai) btnEstrai.addEventListener('click', estraiAlunno);
if (btnReset) btnReset.addEventListener('click', resetAlunni);

aggiornaStatoAlunni();

const NOTIZIE_BREAKING = [
    "NOTIZIA SHOCK! la 3b informatica non possiede consecutivamente per mesi due ore attaccate di centofante",
    "NOTIZIA SHOCK! i termo hanno iniziato a funzionare da lunedi 9/11/2026",
    "NOTIZIA SHOCK! tiron ha preso la prima sufficienza in fisica dopo 3 anni!",
    "NEWS: open day dell irigem del 21 sono andati bene.",
    "gli studenti del terzo e quarto anno si stanno impegnando in dei progetti molto belli e difficili!",
    "NOTIZIA SHOCK! fra poco non si userà un foglio dei bagni per segnare la gente ma si farà sul computer!",
    "NOTIZIA SHOCK! fra poco iniziano le vacanze di natale, guardalo sul countdown!",
    "NOTIZIA SHOCK! i termo hanno riniziato a funzionare!",
    "NEWS! open day 2 inizia il 12 dicembre!",
    "NEWS! ciao ",
    "NEWS! contattato 30 aziende per lo stage e 2 hanno risposto!",
    "NEWS! gheorghe non sa cosa significa fanciullo!",
    "NEWS! tra pochissimo gheorghe si sposa!",
    "NEWS! gheorghe venerdi 03/12/26 ha lesame teorico per la patente !",
     "NEWS! i laboratori orientanti del 02/12/26 sono andati bene!",
];

let indiceNotizia = 0;
const breakingTestoEl = document.getElementById('breaking-testo');

function cambiaNotizia() {
    if (!breakingTestoEl) return;
    indiceNotizia = (indiceNotizia + 1) % NOTIZIE_BREAKING.length;
    breakingTestoEl.textContent = NOTIZIE_BREAKING[indiceNotizia];
}

setInterval(cambiaNotizia, 5000);

function aggiorna() {
    for (let i = 0; i < TIMERS.length; i++) {
        aggiornaTimer(TIMERS[i].id, TIMERS[i].target);
    }
    aggiornaMondo();
}

setInterval(aggiorna, 1000);
aggiorna();

setInterval(aggiornaOrologi, 40);
aggiornaOrologi();
