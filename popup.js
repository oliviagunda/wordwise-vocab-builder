// ─── State ────────────────────────────────────────────────────────────────────
let currentWordData = null;
let quizWords = [];
let quizIndex = 0;
let quizScore = { got: 0, miss: 0 };

// ─── DOM refs ─────────────────────────────────────────────────────────────────
const wordInput = document.getElementById("word-input");
const searchBtn = document.getElementById("search-btn");
const lookupResult = document.getElementById("lookup-result");
const lookupEmpty = document.getElementById("lookup-empty");
const lookupError = document.getElementById("lookup-error");
const lookupLoading = document.getElementById("lookup-loading");
const resultWord = document.getElementById("result-word");
const resultPhonetic = document.getElementById("result-phonetic");
const meaningsContainer = document.getElementById("meanings-container");
const saveBtn = document.getElementById("save-btn");
const savedList = document.getElementById("saved-list");
const savedEmpty = document.getElementById("saved-empty");
const quizEmpty = document.getElementById("quiz-empty");
const quizArea = document.getElementById("quiz-area");
const quizDefinition = document.getElementById("quiz-definition");
const quizSynonyms = document.getElementById("quiz-synonyms");
const quizAnswerArea = document.getElementById("quiz-answer-area");
const quizAnswerWord = document.getElementById("quiz-answer-word");
const quizReveal = document.getElementById("quiz-reveal");
const quizGot = document.getElementById("quiz-got");
const quizMiss = document.getElementById("quiz-miss");
const quizScore$ = document.getElementById("quiz-score");
const quizCount = document.getElementById("quiz-count");
const errorMsg = document.getElementById("error-msg");

// ─── Tab switching ────────────────────────────────────────────────────────────
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById("tab-" + tab.dataset.tab).classList.add("active");
    if (tab.dataset.tab === "saved") renderSaved();
    if (tab.dataset.tab === "quiz") initQuiz();
  });
});

// ─── On popup open: grab selected word ───────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  chrome.runtime.sendMessage({ type: "GET_SELECTED_WORD" }, (response) => {
    if (response && response.word) {
      wordInput.value = response.word;
      lookupWord(response.word);
    }
  });
});

// ─── Search ───────────────────────────────────────────────────────────────────
searchBtn.addEventListener("click", () => {
  const w = wordInput.value.trim();
  if (w) lookupWord(w);
});

wordInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const w = wordInput.value.trim();
    if (w) lookupWord(w);
  }
});

async function lookupWord(word) {
  showState("loading");
  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);
    if (!res.ok) throw new Error("Not found");
    const data = await res.json();
    currentWordData = parseEntry(data[0], word);
    renderResult(currentWordData);
    updateSaveButton(currentWordData.word);
    showState("result");
  } catch (e) {
    errorMsg.textContent = `"${word}" wasn't found. Try another word.`;
    showState("error");
  }
}

function parseEntry(entry, fallbackWord) {
  const word = entry.word || fallbackWord;
  const phonetic = entry.phonetic || (entry.phonetics || []).find(p => p.text)?.text || "";
  const meanings = (entry.meanings || []).slice(0, 3).map(m => {
    const def = (m.definitions || [])[0] || {};
    const syns = [
      ...(m.synonyms || []),
      ...(def.synonyms || [])
    ].slice(0, 6);
    return {
      partOfSpeech: m.partOfSpeech || "",
      definition: def.definition || "",
      example: def.example || "",
      synonyms: syns
    };
  }).filter(m => m.definition);
  return { word, phonetic, meanings };
}

function renderResult(data) {
  resultWord.textContent = data.word;
  resultPhonetic.textContent = data.phonetic;
  meaningsContainer.innerHTML = "";

  data.meanings.forEach(m => {
    const block = document.createElement("div");
    block.className = "meaning-block";

    let html = `<span class="pos-badge">${m.partOfSpeech}</span>`;
    html += `<p class="definition-text">${m.definition}</p>`;
    if (m.example) {
      html += `<p class="example-text">"${m.example}"</p>`;
    }
    if (m.synonyms.length) {
      html += `<p class="synonyms-label">Synonyms</p>`;
      html += `<div class="synonyms-chips">`;
      m.synonyms.forEach(s => {
        html += `<button class="syn-chip" data-word="${s}">${s}</button>`;
      });
      html += `</div>`;
    }

    block.innerHTML = html;
    meaningsContainer.appendChild(block);
  });

  // Synonym chips → look up that word
  meaningsContainer.querySelectorAll(".syn-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      const w = chip.dataset.word;
      wordInput.value = w;
      lookupWord(w);
    });
  });
}

function showState(state) {
  lookupResult.classList.add("hidden");
  lookupEmpty.classList.add("hidden");
  lookupError.classList.add("hidden");
  lookupLoading.classList.add("hidden");
  if (state === "result") lookupResult.classList.remove("hidden");
  else if (state === "empty") lookupEmpty.classList.remove("hidden");
  else if (state === "error") lookupError.classList.remove("hidden");
  else if (state === "loading") lookupLoading.classList.remove("hidden");
}

// ─── Save word ────────────────────────────────────────────────────────────────
saveBtn.addEventListener("click", () => {
  if (!currentWordData) return;
  chrome.storage.local.get("savedWords", ({ savedWords = [] }) => {
    const exists = savedWords.find(w => w.word === currentWordData.word);
    if (exists) {
      showToast("Already saved!");
      return;
    }
    const entry = {
      word: currentWordData.word,
      phonetic: currentWordData.phonetic,
      meanings: currentWordData.meanings
    };
    savedWords.push(entry);
    chrome.storage.local.set({ savedWords }, () => {
      saveBtn.classList.add("saved");
      saveBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg> Saved`;
      showToast("Word saved! ✓");
    });
  });
});

function updateSaveButton(word) {
  chrome.storage.local.get("savedWords", ({ savedWords = [] }) => {
    const exists = savedWords.find(w => w.word === word);
    if (exists) {
      saveBtn.classList.add("saved");
      saveBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg> Saved`;
    } else {
      saveBtn.classList.remove("saved");
      saveBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg> Save`;
    }
  });
}

// ─── Saved tab ────────────────────────────────────────────────────────────────
function renderSaved() {
  chrome.storage.local.get("savedWords", ({ savedWords = [] }) => {
    if (!savedWords.length) {
      savedEmpty.classList.remove("hidden");
      savedList.classList.add("hidden");
      return;
    }
    savedEmpty.classList.add("hidden");
    savedList.classList.remove("hidden");
    savedList.innerHTML = "";

    [...savedWords].reverse().forEach((entry, i) => {
      const realIndex = savedWords.length - 1 - i;
      const card = document.createElement("div");
      card.className = "saved-card";
      const m = entry.meanings[0] || {};
      card.innerHTML = `
        <button class="delete-btn" data-index="${realIndex}" title="Remove">✕</button>
        <div class="saved-word">${entry.word}</div>
        ${m.partOfSpeech ? `<div class="saved-pos">${m.partOfSpeech}</div>` : ""}
        <div class="saved-def">${m.definition || ""}</div>
      `;
      savedList.appendChild(card);
    });

    savedList.querySelectorAll(".delete-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.index);
        chrome.storage.local.get("savedWords", ({ savedWords = [] }) => {
          savedWords.splice(idx, 1);
          chrome.storage.local.set({ savedWords }, () => {
            showToast("Word removed");
            renderSaved();
          });
        });
      });
    });
  });
}

// ─── Quiz tab ─────────────────────────────────────────────────────────────────
function initQuiz() {
  chrome.storage.local.get("savedWords", ({ savedWords = [] }) => {
    if (!savedWords.length) {
      quizEmpty.classList.remove("hidden");
      quizArea.classList.add("hidden");
      return;
    }
    quizEmpty.classList.add("hidden");
    quizArea.classList.remove("hidden");
    quizWords = shuffle([...savedWords]);
    quizIndex = 0;
    quizScore = { got: 0, miss: 0 };
    updateQuizScore();
    showQuizCard();
  });
}

function showQuizCard() {
  if (quizIndex >= quizWords.length) {
    // Round complete — restart
    quizWords = shuffle(quizWords);
    quizIndex = 0;
    showToast("Round complete! Shuffling… 🔀");
    setTimeout(showQuizCard, 400);
    return;
  }

  const entry = quizWords[quizIndex];
  const m = entry.meanings[0] || {};
  quizDefinition.textContent = m.definition || "No definition available.";
  quizAnswerWord.textContent = entry.word;
  quizCount.textContent = `${quizIndex + 1} / ${quizWords.length}`;

  // Synonyms as hints
  const syns = (m.synonyms || []).slice(0, 4);
  quizSynonyms.innerHTML = "";
  if (syns.length) {
    const label = document.createElement("span");
    label.className = "quiz-hint-label";
    label.textContent = "Hint – synonyms:";
    quizSynonyms.appendChild(label);
    syns.forEach(s => {
      const chip = document.createElement("span");
      chip.className = "syn-chip";
      chip.textContent = s;
      quizSynonyms.appendChild(chip);
    });
  }

  quizAnswerArea.classList.add("hidden");
  quizReveal.classList.remove("hidden");
}

quizReveal.addEventListener("click", () => {
  quizAnswerArea.classList.remove("hidden");
  quizReveal.classList.add("hidden");
});

quizGot.addEventListener("click", () => {
  quizScore.got++;
  quizIndex++;
  updateQuizScore();
  showQuizCard();
});

quizMiss.addEventListener("click", () => {
  quizScore.miss++;
  quizIndex++;
  updateQuizScore();
  showQuizCard();
});

function updateQuizScore() {
  quizScore$.innerHTML = `${quizScore.got} ✓ &nbsp; ${quizScore.miss} ✗`;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

let toastTimeout;
function showToast(msg) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2000);
}
