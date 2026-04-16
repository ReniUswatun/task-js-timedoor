const outputEl = document.getElementById("console-output");
const clearBtn = document.getElementById("clear-log");
const runAllBtn = document.getElementById("run-all");
const meetingNavEl = document.getElementById("meeting-nav");
const meetingGridEl = document.getElementById("meeting-grid");

const rawConsoleLog = console.log.bind(console);
const rawConsoleError = console.error.bind(console);
const rawWindowPrint = window.print ? window.print.bind(window) : null;
let activeMeetingId = null;

const meetings = [
  { id: 1, file: "./scriptM1GD.js", available: true },
  { id: 2, file: "./scriptM2.js", available: true },
  { id: 3, file: "./scriptM3.js", available: true },
  { id: 4, file: "./scriptM4.js", available: true },
  { id: 5, file: "./scriptM5.js", available: true },
  { id: 6, file: "./scriptM6.js", available: true },
  { id: 7, file: "./scriptM7.js", available: true },
  { id: 9, file: "./scriptM9.js", available: true },
  { id: 10, file: "./scriptM10.js", available: true },
  { id: 11, file: "./scriptM11.js", available: true },
  { id: 12, file: "./scriptM12.js", available: true },
  { id: 13, file: "./scriptM13.js", available: true },
  { id: 14, file: "./scriptM14.js", available: true },
];

const statusMap = new Map();

function toText(value) {
  if (typeof value === "string") return value;
  if (value instanceof Error) return `${value.name}: ${value.message}`;
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

function appendLog(type, args) {
  if (!outputEl) return;
  const line = args.map(toText).join(" ");
  const prefix = type === "error" ? "[ERROR] " : "";
  const row = `${prefix}${line}\n`;

  outputEl.textContent += row;
  outputEl.scrollTop = outputEl.scrollHeight;

  if (activeMeetingId !== null) {
    const meetingOut = document.getElementById(
      `meeting-output-${activeMeetingId}`,
    );
    if (meetingOut) {
      meetingOut.textContent += row;
      meetingOut.scrollTop = meetingOut.scrollHeight;
    }
  }
}

function setStatus(meetingId, text, type = "") {
  const statusEl = statusMap.get(meetingId);
  if (!statusEl) return;
  statusEl.className = "meeting-status";
  if (type) {
    statusEl.classList.add(type);
  }
  statusEl.textContent = text;
}

function createMeetingUI() {
  if (!meetingNavEl || !meetingGridEl) return;

  meetingNavEl.innerHTML = "";
  meetingGridEl.innerHTML = "";

  meetings.forEach((meeting) => {
    const chip = document.createElement("a");
    chip.className = "meeting-chip";
    chip.href = `#meeting-${meeting.id}`;
    chip.textContent = `M${meeting.id}`;
    meetingNavEl.appendChild(chip);

    const card = document.createElement("article");
    card.id = `meeting-${meeting.id}`;
    card.className = "meeting-item";

    const title = document.createElement("h3");
    title.textContent = `Meeting ${meeting.id}`;

    const status = document.createElement("p");
    status.className = "meeting-status";
    status.textContent = meeting.available
      ? "Belum dijalankan"
      : "File belum tersedia";

    statusMap.set(meeting.id, status);

    const runBtn = document.createElement("button");
    runBtn.type = "button";
    runBtn.textContent = "Run Meeting";
    runBtn.disabled = !meeting.available;
    runBtn.addEventListener("click", () => {
      runMeeting(meeting);
    });

    const extraActions = document.createElement("div");
    extraActions.className = "meeting-actions";

    if (meeting.id === 11) {
      const riceBtn = document.createElement("button");
      riceBtn.type = "button";
      riceBtn.textContent = "Rice Dish";
      riceBtn.addEventListener("click", () => {
        activeMeetingId = 11;
        try {
          if (typeof window.rice === "function") {
            window.rice();
            setStatus(11, "Siap dipresentasikan", "ok");
          } else {
            console.error("rice() has not been defined yet");
            setStatus(11, "rice() belum tersedia", "fail");
          }
        } finally {
          activeMeetingId = null;
        }
      });

      const noodleBtn = document.createElement("button");
      noodleBtn.type = "button";
      noodleBtn.textContent = "Noodle Dish";
      noodleBtn.addEventListener("click", () => {
        activeMeetingId = 11;
        try {
          if (typeof window.noodle === "function") {
            window.noodle();
            setStatus(11, "Siap dipresentasikan", "ok");
          } else {
            console.error("noodle() has not been defined yet");
            setStatus(11, "noodle() belum tersedia", "fail");
          }
        } finally {
          activeMeetingId = null;
        }
      });

      extraActions.appendChild(riceBtn);
      extraActions.appendChild(noodleBtn);
    }

    if (meeting.id === 12) {
      const rectBtn = document.createElement("button");
      rectBtn.type = "button";
      rectBtn.textContent = "Rectangle";
      rectBtn.addEventListener("click", () => {
        activeMeetingId = 12;
        try {
          if (typeof window.rect === "function") {
            window.rect();
            setStatus(12, "Siap dipresentasikan", "ok");
          } else {
            console.error("rect() has not been defined yet");
            setStatus(12, "rect() belum tersedia", "fail");
          }
        } finally {
          activeMeetingId = null;
        }
      });

      const squareBtn = document.createElement("button");
      squareBtn.type = "button";
      squareBtn.textContent = "Square";
      squareBtn.addEventListener("click", () => {
        activeMeetingId = 12;
        try {
          if (typeof window.square === "function") {
            window.square();
            setStatus(12, "Siap dipresentasikan", "ok");
          } else {
            console.error("square() has not been defined yet");
            setStatus(12, "square() belum tersedia", "fail");
          }
        } finally {
          activeMeetingId = null;
        }
      });

      extraActions.appendChild(rectBtn);
      extraActions.appendChild(squareBtn);
    }

    const out = document.createElement("pre");
    out.id = `meeting-output-${meeting.id}`;
    out.className = "meeting-output";
    out.textContent = "Belum ada output";

    card.appendChild(title);
    card.appendChild(status);
    card.appendChild(runBtn);
    if (meeting.id === 11 || meeting.id === 12) {
      const hint = document.createElement("p");
      hint.className = "meeting-hint";
      hint.textContent =
        meeting.id === 11
          ? "Klik tombol di bawah untuk menjalankan function rice() dan noodle()."
          : "Klik tombol di bawah untuk menghitung area dan perimeter shape.";
      card.appendChild(hint);
      card.appendChild(extraActions);
    }
    card.appendChild(out);
    meetingGridEl.appendChild(card);
  });
}

console.log = (...args) => {
  rawConsoleLog(...args);
  appendLog("log", args);
};

console.error = (...args) => {
  rawConsoleError(...args);
  appendLog("error", args);
};

window.print = (...args) => {
  if (args.length) {
    console.log(...args);
    return;
  }

  if (rawWindowPrint) {
    rawWindowPrint();
  }
};

if (clearBtn && outputEl) {
  clearBtn.addEventListener("click", () => {
    outputEl.textContent = "";
  });
}

async function runMeeting(meeting) {
  if (!meeting.available) return;

  setStatus(meeting.id, "Running...");
  const meetingOut = document.getElementById(`meeting-output-${meeting.id}`);
  if (meetingOut) {
    meetingOut.textContent = "";
  }

  activeMeetingId = meeting.id;
  console.log(`\n===== Meeting ${meeting.id} =====`);

  try {
    await loadClassicScript(meeting.file);
    setStatus(meeting.id, "Selesai", "ok");
    console.log(`Meeting ${meeting.id} loaded from ${meeting.file}`);
  } catch (error) {
    setStatus(meeting.id, "Gagal dijalankan", "fail");
    console.error(`Meeting ${meeting.id} failed`, error);
  } finally {
    activeMeetingId = null;
  }
}

function loadClassicScript(src) {
  return new Promise((resolve, reject) => {
    const el = document.createElement("script");
    el.src = `${src}?t=${Date.now()}`;
    el.defer = true;
    el.onload = () => resolve();
    el.onerror = () => reject(new Error(`Cannot load ${src}`));
    document.body.appendChild(el);
  });
}

async function runAllMeetings() {
  console.log("Running tasks from meeting 1 to 14...");

  for (const meeting of meetings) {
    if (!meeting.available) {
      setStatus(meeting.id, "Tidak ada file (skip)", "fail");
      console.log(`Meeting ${meeting.id} skipped (file not available)`);
      continue;
    }
    await runMeeting(meeting);
  }

  console.log("All meetings finished.");
}

if (runAllBtn) {
  runAllBtn.addEventListener("click", runAllMeetings);
}

createMeetingUI();
runAllMeetings();
