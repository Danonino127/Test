const quizForm = document.getElementById("quizForm");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");

const resultSection = document.getElementById("result");
const resultTitle = document.getElementById("result-title");
const resultDesc = document.getElementById("result-desc");
const resultTips = document.getElementById("result-tips");

const shareBtn = document.getElementById("shareBtn");
const shareMsg = document.getElementById("shareMsg");

let lastShareText = ""; // texto a compartir

submitBtn.addEventListener("click", () => {
  const categories = {
    compromiso: 0,
    confianza: 0,
    autoestima: 0,
    comunicacion: 0,
    infidelidad: 0,
    chapulineo: 0,
  };

  const questions = document.querySelectorAll(".question");
  let answered = 0;

  questions.forEach((q) => {
    const selected = q.querySelector("input[type='radio']:checked");
    if (selected) {
      answered++;
      const value = selected.value;
      if (categories[value] !== undefined) {
        categories[value]++;
      }
    }
  });

  if (answered < questions.length) {
    alert("Responde todas las preguntitas antes de ver tu resultado, bb 💗");
    return;
  }

  // Sacar categoría principal
  let mainCategory = null;
  let maxScore = -1;

  Object.entries(categories).forEach(([key, value]) => {
    if (value > maxScore) {
      maxScore = value;
      mainCategory = key;
    }
  });

  showResult(mainCategory, categories);
});

function showResult(category, categories) {
  let title = "";
  let desc = "";
  let tips = "";

  switch (category) {
    case "compromiso":
      title = "Miedo al compromiso (pero corazón enorme) 💔➡️💖";
      desc =
        "Tienes tendencia a huir cuando las cosas se ponen serias. No es que no sientas, es que te da miedo que te lastimen otra vez.";
      tips =
        "Ir despacio también es válido, pero comunica lo que sientes. Poner límites sanos y expresar tus miedos puede hacer que el compromiso se sienta más seguro y menos terrorífico.";
      break;

    case "confianza":
      title = "Traumita de confianza (modo FBI ON) 🕵️‍♀️";
      desc =
        "Te cuesta confiar y tu mente arma historias sola cuando algo se siente raro. Tus experiencias pasadas dejaron huella.";
      tips =
        "Está bien ser cuidadoso/a, pero no todos son tu ex. Hablar de tus inseguridades y establecer acuerdos claros puede ayudarte a sentirte más tranquilx en la relación.";
      break;

    case "autoestima":
      title = "Autoestima herida (pero potencial increíble) 💫";
      desc =
        "Tiendes a pensar que no eres suficiente o que las demás personas siempre serán mejores que tú. Eso duele mucho.";
      tips =
        "Trabaja en recordar lo que sí aportas a una relación. Rodéate de personas que te valoren y, si puedes, busca espacios donde puedas trabajar tu amor propio (terapia, journaling, etc.).";
      break;

    case "comunicacion":
      title = "Comunicación modo “todo bien” (cuando no lo está) 🙃";
      desc =
        "Prefieres guardarte lo que sientes para no incomodar, pero eso termina acumulando resentimiento y confusiones.";
      tips =
        "Decir lo que sientes no te hace dramático/a. Practica expresar cosas pequeñas primero. La comunicación honesta ahorra muchos malentendidos y más traumas.";
      break;

    case "infidelidad":
      title = "Herida por infidelidad (la traición pega fuerte) 💔";
      desc =
        "Has vivido la experiencia de que alguien en quien confiabas fue infiel y eso dejó una marca de desconfianza y dolor.";
      tips =
        "Permítete procesar la rabia y el duelo. Buscar apoyo, poner límites claros y, si decides volver a vincularte, tomártelo con calma y exigir coherencia.";
      break;

    case "chapulineo":
      title = "Chapulineo (saltos que rompen la confianza) 🦗💥";
      desc =
        "Te han chapulineado o has visto cómo se saltan los códigos básicos, y eso te hace dudar de la lealtad de las personas.";
      tips =
        "Reconocer patrones y no normalizar el ser la opción fácil. Valora tu tiempo y busca relaciones donde haya respeto real por tus límites y emociones.";
      break;

    default:
      title = "Traumas amorosos nivel misterio ✨";
      desc =
        "Tus respuestas están bastante equilibradas entre varios tipos de dramitas.";
      tips =
        "Que esto te sirva para reflexionar qué patrones se repiten en tus relaciones y qué te gustaría cambiar.";
  }

  // Determinar nivel de trauma según la puntuación máxima en una categoría
  const maxScore = Math.max(
    categories.compromiso,
    categories.confianza,
    categories.autoestima,
    categories.comunicacion,
    categories.infidelidad,
    categories.chapulineo
  );

  let levelLabel = "Bajo";
  if (maxScore >= 3) {
    levelLabel = "Alto";
  } else if (maxScore === 2) {
    levelLabel = "Medio";
  }

  const extraInfo = `Puntajes internos (modo chismecito):
Compromiso: ${categories.compromiso} · Confianza: ${categories.confianza} · Autoestima: ${categories.autoestima} · Comunicación: ${categories.comunicacion} · Infidelidad: ${categories.infidelidad} · Chapulineo: ${categories.chapulineo}.`;

  resultTitle.textContent = `Nivel: ${levelLabel} — ${title}`;
  resultDesc.textContent = desc;
  resultTips.textContent = tips + " " + extraInfo;

  // Texto que el usuario va a compartir
  lastShareText =
    `Acabo de hacer el "¿Qué tan traumado/a estás? — Test Kawaii" 💘` +
    `\n\nNivel: ${levelLabel}` +
    `\nResultado principal: ${title}` +
    `\n${desc}` +
    `\n\nReflexión: ${tips}` +
    `\n\n${extraInfo}`;

  resultSection.classList.remove("hidden");
  resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

resetBtn.addEventListener("click", () => {
  quizForm.reset();
  resultSection.classList.add("hidden");
  shareMsg.textContent = "";
  lastShareText = "";
});

// Compartir resultados (NO el link de la página)
shareBtn.addEventListener("click", async () => {
  shareMsg.textContent = "";

  if (!lastShareText) {
    shareMsg.textContent = "Primero haz el test y ve tu resultado 💗";
    return;
  }

  const shareData = {
    title: "Mis traumas amorosos kawaii",
    text: lastShareText,
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
      shareMsg.textContent = "Resultado compartido. Que empiece el chismecito 😌";
    } catch (err) {
      // usuario canceló, no pasa nada
    }
  } else if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(lastShareText);
      shareMsg.textContent =
        "Resultado copiado al portapapeles 💾 pégalo donde quieras.";
    } catch (err) {
      shareMsg.textContent =
        "No se pudo copiar automáticamente, pero puedes seleccionar y copiar el texto del resultado 💗";
    }
  } else {
    shareMsg.textContent =
      "Tu navegador es medio antigüito, pero puedes copiar el texto del resultado manualmente ✨";
  }
});
