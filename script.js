const canvas = document.querySelector("#wheel");
const ctx = canvas.getContext("2d");
const fireworksCanvas = document.querySelector("#fireworks");
const fireworksCtx = fireworksCanvas.getContext("2d");
const wheelShell = document.querySelector(".wheel-shell");
const resultEl = document.querySelector("#result");
const translationEl = document.querySelector("#translation");
const minInput = document.querySelector("#minNumber");
const maxInput = document.querySelector("#maxNumber");
const speedInput = document.querySelector("#speed");
const spinButton = document.querySelector("#spinButton");
const centerSpinButton = document.querySelector("#centerSpinButton");
const shuffleButton = document.querySelector("#shuffleButton");
const clearHistoryButton = document.querySelector("#clearHistory");
const historyEl = document.querySelector("#history");
const tabButtons = [...document.querySelectorAll(".tab")];
const numberPanel = document.querySelector("#numberPanel");
const vocabPanel = document.querySelector("#vocabPanel");
const topicSelect = document.querySelector("#topicSelect");
const topicButton = document.querySelector("#topicButton");
const topicMenu = document.querySelector("#topicMenu");
const vocabInput = document.querySelector("#vocabInput");
const vocabLineNumbers = document.querySelector("#vocabLineNumbers");
const wordLimitInput = document.querySelector("#wordLimit");
const wordOrderSelect = document.querySelector("#wordOrder");
const newTopicNameInput = document.querySelector("#newTopicName");
const addTopicButton = document.querySelector("#addTopicButton");
const speakButton = document.querySelector("#speakButton");

const topics = {
  animals: {
    label: "Animals - Động vật",
    words: [
      ["cat", "con mèo"], ["dog", "con chó"], ["bird", "con chim"], ["fish", "con cá"],
      ["rabbit", "con thỏ"], ["duck", "con vịt"], ["cow", "con bò"], ["pig", "con heo"],
      ["lion", "sư tử"], ["tiger", "con hổ"], ["bear", "con gấu"], ["monkey", "con khỉ"]
    ]
  },
  colors: {
    label: "Colors - Màu sắc",
    words: [
      ["red", "màu đỏ"], ["blue", "màu xanh dương"], ["yellow", "màu vàng"], ["green", "màu xanh lá"],
      ["pink", "màu hồng"], ["purple", "màu tím"], ["orange", "màu cam"], ["black", "màu đen"],
      ["white", "màu trắng"], ["brown", "màu nâu"], ["gray", "màu xám"]
    ]
  },
  fruits: {
    label: "Fruits - Trái cây",
    words: [
      ["apple", "quả táo"], ["banana", "quả chuối"], ["orange", "quả cam"], ["mango", "quả xoài"],
      ["grape", "quả nho"], ["pear", "quả lê"], ["melon", "quả dưa"], ["peach", "quả đào"],
      ["lemon", "quả chanh"], ["coconut", "quả dừa"]
    ]
  },
  school: {
    label: "School - Trường học",
    words: [
      ["book", "quyển sách"], ["pen", "bút mực"], ["pencil", "bút chì"], ["ruler", "thước kẻ"],
      ["bag", "cặp sách"], ["desk", "bàn học"], ["chair", "ghế"], ["board", "bảng"],
      ["teacher", "giáo viên"], ["student", "học sinh"]
    ]
  },
  family: {
    label: "Family - Gia đình",
    words: [
      ["mom", "mẹ"], ["dad", "bố"], ["baby", "em bé"], ["brother", "anh/em trai"],
      ["sister", "chị/em gái"], ["grandma", "bà"], ["grandpa", "ông"], ["aunt", "cô/dì"],
      ["uncle", "chú/cậu"]
    ]
  },
  actions: {
    label: "Actions - Hành động",
    words: [
      ["run", "chạy"], ["jump", "nhảy"], ["sing", "hát"], ["dance", "nhảy múa"],
      ["read", "đọc"], ["write", "viết"], ["draw", "vẽ"], ["swim", "bơi"],
      ["clap", "vỗ tay"], ["smile", "mỉm cười"]
    ]
  },
  numbers: {
    label: "Numbers - Số đếm",
    words: [
      ["one", "số một"], ["two", "số hai"], ["three", "số ba"], ["four", "số bốn"],
      ["five", "số năm"], ["six", "số sáu"], ["seven", "số bảy"], ["eight", "số tám"],
      ["nine", "số chín"], ["ten", "số mười"], ["twenty", "số hai mươi"], ["hundred", "một trăm"]
    ]
  },
  days: {
    label: "Days - Các ngày",
    words: [
      ["Monday", "thứ Hai"], ["Tuesday", "thứ Ba"], ["Wednesday", "thứ Tư"], ["Thursday", "thứ Năm"],
      ["Friday", "thứ Sáu"], ["Saturday", "thứ Bảy"], ["Sunday", "Chủ nhật"], ["today", "hôm nay"],
      ["tomorrow", "ngày mai"], ["yesterday", "hôm qua"]
    ]
  },
  months: {
    label: "Months - Các tháng",
    words: [
      ["January", "tháng Một"], ["February", "tháng Hai"], ["March", "tháng Ba"], ["April", "tháng Tư"],
      ["May", "tháng Năm"], ["June", "tháng Sáu"], ["July", "tháng Bảy"], ["August", "tháng Tám"],
      ["September", "tháng Chín"], ["October", "tháng Mười"], ["November", "tháng Mười một"], ["December", "tháng Mười hai"]
    ]
  },
  weather: {
    label: "Weather - Thời tiết",
    words: [
      ["sunny", "nắng"], ["rainy", "mưa"], ["cloudy", "nhiều mây"], ["windy", "có gió"],
      ["stormy", "có bão"], ["snowy", "có tuyết"], ["hot", "nóng"], ["cold", "lạnh"],
      ["warm", "ấm áp"], ["cool", "mát mẻ"], ["weather", "thời tiết"]
    ]
  },
  food: {
    label: "Food - Đồ ăn",
    words: [
      ["rice", "cơm"], ["bread", "bánh mì"], ["noodles", "mì"], ["egg", "trứng"],
      ["chicken", "thịt gà"], ["fish", "cá"], ["soup", "súp"], ["cake", "bánh ngọt"],
      ["cookie", "bánh quy"], ["ice cream", "kem"], ["sandwich", "bánh kẹp"]
    ]
  },
  drinks: {
    label: "Drinks - Đồ uống",
    words: [
      ["water", "nước lọc"], ["milk", "sữa"], ["juice", "nước ép"], ["tea", "trà"],
      ["coffee", "cà phê"], ["lemonade", "nước chanh"], ["smoothie", "sinh tố"], ["soda", "nước ngọt"],
      ["hot chocolate", "sô cô la nóng"], ["yogurt", "sữa chua"]
    ]
  },
  clothes: {
    label: "Clothes - Quần áo",
    words: [
      ["shirt", "áo sơ mi"], ["T-shirt", "áo thun"], ["dress", "váy"], ["skirt", "chân váy"],
      ["pants", "quần dài"], ["shorts", "quần ngắn"], ["shoes", "giày"], ["socks", "tất"],
      ["hat", "mũ"], ["jacket", "áo khoác"], ["uniform", "đồng phục"]
    ]
  },
  body: {
    label: "Body - Cơ thể",
    words: [
      ["head", "đầu"], ["hair", "tóc"], ["eye", "mắt"], ["ear", "tai"],
      ["nose", "mũi"], ["mouth", "miệng"], ["tooth", "răng"], ["hand", "bàn tay"],
      ["arm", "cánh tay"], ["leg", "chân"], ["foot", "bàn chân"]
    ]
  },
  home: {
    label: "Home - Nhà cửa",
    words: [
      ["house", "ngôi nhà"], ["room", "căn phòng"], ["door", "cửa ra vào"], ["window", "cửa sổ"],
      ["bed", "giường"], ["table", "bàn"], ["sofa", "ghế sofa"], ["kitchen", "nhà bếp"],
      ["bathroom", "phòng tắm"], ["garden", "khu vườn"], ["lamp", "đèn"]
    ]
  },
  toys: {
    label: "Toys - Đồ chơi",
    words: [
      ["ball", "quả bóng"], ["doll", "búp bê"], ["car", "xe đồ chơi"], ["kite", "diều"],
      ["robot", "người máy"], ["teddy bear", "gấu bông"], ["blocks", "khối xếp hình"], ["puzzle", "trò ghép hình"],
      ["yo-yo", "con quay yo-yo"], ["train", "tàu hỏa đồ chơi"]
    ]
  },
  transport: {
    label: "Transport - Phương tiện",
    words: [
      ["bike", "xe đạp"], ["car", "ô tô"], ["bus", "xe buýt"], ["train", "tàu hỏa"],
      ["plane", "máy bay"], ["boat", "thuyền"], ["taxi", "xe taxi"], ["motorbike", "xe máy"],
      ["truck", "xe tải"], ["ship", "tàu thủy"]
    ]
  },
  places: {
    label: "Places - Địa điểm",
    words: [
      ["school", "trường học"], ["home", "nhà"], ["park", "công viên"], ["zoo", "sở thú"],
      ["shop", "cửa hàng"], ["market", "chợ"], ["library", "thư viện"], ["hospital", "bệnh viện"],
      ["cinema", "rạp chiếu phim"], ["museum", "bảo tàng"]
    ]
  },
  classroom: {
    label: "Classroom - Lớp học",
    words: [
      ["classroom", "lớp học"], ["lesson", "bài học"], ["homework", "bài tập về nhà"], ["notebook", "vở"],
      ["eraser", "cục tẩy"], ["crayon", "bút sáp"], ["glue", "keo dán"], ["scissors", "kéo"],
      ["computer", "máy tính"], ["clock", "đồng hồ"]
    ]
  },
  subjects: {
    label: "Subjects - Môn học",
    words: [
      ["English", "môn tiếng Anh"], ["Math", "môn Toán"], ["Science", "môn Khoa học"], ["Art", "môn Mỹ thuật"],
      ["Music", "môn Âm nhạc"], ["PE", "môn Thể dục"], ["Vietnamese", "môn Tiếng Việt"], ["History", "môn Lịch sử"],
      ["Geography", "môn Địa lý"], ["IT", "môn Tin học"]
    ]
  },
  sports: {
    label: "Sports - Thể thao",
    words: [
      ["football", "bóng đá"], ["basketball", "bóng rổ"], ["badminton", "cầu lông"], ["tennis", "quần vợt"],
      ["volleyball", "bóng chuyền"], ["swimming", "bơi lội"], ["running", "chạy bộ"], ["cycling", "đạp xe"],
      ["skating", "trượt patin"], ["table tennis", "bóng bàn"]
    ]
  },
  hobbies: {
    label: "Hobbies - Sở thích",
    words: [
      ["reading", "đọc sách"], ["drawing", "vẽ tranh"], ["singing", "ca hát"], ["dancing", "nhảy múa"],
      ["cooking", "nấu ăn"], ["playing games", "chơi trò chơi"], ["watching TV", "xem tivi"], ["listening to music", "nghe nhạc"],
      ["taking photos", "chụp ảnh"], ["gardening", "làm vườn"]
    ]
  },
  feelings: {
    label: "Feelings - Cảm xúc",
    words: [
      ["happy", "vui vẻ"], ["sad", "buồn"], ["angry", "tức giận"], ["scared", "sợ hãi"],
      ["tired", "mệt"], ["hungry", "đói"], ["thirsty", "khát"], ["excited", "hào hứng"],
      ["bored", "chán"], ["proud", "tự hào"]
    ]
  },
  adjectives: {
    label: "Adjectives - Tính từ",
    words: [
      ["big", "to"], ["small", "nhỏ"], ["long", "dài"], ["short", "ngắn"],
      ["fast", "nhanh"], ["slow", "chậm"], ["new", "mới"], ["old", "cũ/già"],
      ["clean", "sạch"], ["dirty", "bẩn"], ["beautiful", "đẹp"]
    ]
  },
  prepositions: {
    label: "Prepositions - Giới từ",
    words: [
      ["in", "ở trong"], ["on", "ở trên"], ["under", "ở dưới"], ["next to", "bên cạnh"],
      ["behind", "đằng sau"], ["in front of", "phía trước"], ["between", "ở giữa"], ["near", "gần"],
      ["above", "phía trên"], ["below", "phía dưới"]
    ]
  },
  dailyRoutines: {
    label: "Daily Routines - Sinh hoạt hằng ngày",
    words: [
      ["wake up", "thức dậy"], ["brush teeth", "đánh răng"], ["wash face", "rửa mặt"], ["have breakfast", "ăn sáng"],
      ["go to school", "đi học"], ["study", "học bài"], ["play", "chơi"], ["have dinner", "ăn tối"],
      ["take a shower", "tắm"], ["go to bed", "đi ngủ"]
    ]
  },
  jobs: {
    label: "Jobs - Nghề nghiệp",
    words: [
      ["doctor", "bác sĩ"], ["nurse", "y tá"], ["teacher", "giáo viên"], ["farmer", "nông dân"],
      ["driver", "tài xế"], ["police officer", "cảnh sát"], ["firefighter", "lính cứu hỏa"], ["cook", "đầu bếp"],
      ["pilot", "phi công"], ["dentist", "nha sĩ"]
    ]
  },
  nature: {
    label: "Nature - Thiên nhiên",
    words: [
      ["tree", "cây"], ["flower", "bông hoa"], ["grass", "cỏ"], ["river", "dòng sông"],
      ["sea", "biển"], ["mountain", "núi"], ["sky", "bầu trời"], ["cloud", "đám mây"],
      ["sun", "mặt trời"], ["moon", "mặt trăng"], ["star", "ngôi sao"]
    ]
  },
  health: {
    label: "Health - Sức khỏe",
    words: [
      ["healthy", "khỏe mạnh"], ["sick", "bị ốm"], ["fever", "sốt"], ["cough", "ho"],
      ["headache", "đau đầu"], ["stomachache", "đau bụng"], ["medicine", "thuốc"], ["doctor", "bác sĩ"],
      ["rest", "nghỉ ngơi"], ["exercise", "tập thể dục"]
    ]
  },
  questionWords: {
    label: "Question Words - Từ để hỏi",
    words: [
      ["what", "cái gì"], ["where", "ở đâu"], ["when", "khi nào"], ["who", "ai"],
      ["why", "tại sao"], ["how", "như thế nào"], ["which", "cái nào"], ["whose", "của ai"],
      ["how many", "bao nhiêu"], ["how old", "bao nhiêu tuổi"]
    ]
  }
};

const palettes = [
  ["#e64747", "#f5b83d", "#0e8f7f", "#3467d6", "#a552d1", "#f0733a"],
  ["#ff6b6b", "#4ecdc4", "#ffe66d", "#1a535c", "#7d5fff", "#ff9f1c"],
  ["#d7263d", "#21a179", "#f4c95d", "#2f52e0", "#8f2d56", "#40bcd8"]
];

const vocabularyColors = {
  red: "#e53935",
  blue: "#1e63d6",
  yellow: "#f6c945",
  green: "#149a63",
  pink: "#f36aae",
  purple: "#8a4bd8",
  orange: "#f57c24",
  black: "#1d2329",
  white: "#ffffff",
  brown: "#8b5a2b",
  gray: "#8f9aa3",
  grey: "#8f9aa3"
};

let items = [];
let allVocab = [];
let paletteIndex = 0;
let rotation = 0;
let isSpinning = false;
let activeMode = "number";
let itemKey = "";
let lastResult = null;
let audioContext = null;
let suspenseTimer = null;
let suspenseStep = 0;
let fireworkParticles = [];
let fireworkFrame = null;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function getAudioContext() {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioContext = new AudioContextClass();
  }

  if (audioContext.state === "suspended") {
    audioContext.resume();
  }

  return audioContext;
}

function playTone(frequency, duration, type = "sine", volume = 0.08) {
  const context = getAudioContext();
  if (!context) return;

  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const now = context.currentTime;

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(now);
  oscillator.stop(now + duration + 0.02);
}

function startSuspenseSound() {
  stopSuspenseSound();
  suspenseStep = 0;

  function tick() {
    if (!isSpinning) return;
    const progress = Math.min(suspenseStep / 34, 1);
    const frequency = 280 + progress * 340;
    const delay = 145 - progress * 82;
    playTone(frequency, 0.045, "square", 0.045);
    suspenseStep += 1;
    suspenseTimer = window.setTimeout(tick, delay);
  }

  tick();
}

function stopSuspenseSound() {
  if (suspenseTimer) {
    window.clearTimeout(suspenseTimer);
    suspenseTimer = null;
  }
}

function playWinSound() {
  [523.25, 659.25, 783.99, 1046.5].forEach((frequency, index) => {
    window.setTimeout(() => playTone(frequency, 0.16, "triangle", 0.075), index * 85);
  });
}

function resizeFireworksCanvas() {
  const rect = fireworksCanvas.getBoundingClientRect();
  const scale = window.devicePixelRatio || 1;
  fireworksCanvas.width = Math.max(1, Math.round(rect.width * scale));
  fireworksCanvas.height = Math.max(1, Math.round(rect.height * scale));
  fireworksCtx.setTransform(scale, 0, 0, scale, 0, 0);
}

function launchFireworks() {
  resizeFireworksCanvas();
  fireworkParticles = [];
  if (fireworkFrame) cancelAnimationFrame(fireworkFrame);

  const rect = fireworksCanvas.getBoundingClientRect();
  const colors = ["#e64747", "#f5b83d", "#0e8f7f", "#3467d6", "#a552d1", "#f0733a", "#ffffff"];
  const bursts = [
    [rect.width * 0.5, rect.height * 0.32],
    [rect.width * 0.34, rect.height * 0.48],
    [rect.width * 0.66, rect.height * 0.48]
  ];

  bursts.forEach(([x, y], burstIndex) => {
    for (let index = 0; index < 54; index += 1) {
      const angle = (Math.PI * 2 * index) / 54;
      const speed = 2.1 + Math.random() * 4.1 + burstIndex * 0.35;
      fireworkParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 58 + Math.random() * 24,
        age: 0,
        size: 2 + Math.random() * 2.8,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  });

  function animateFireworks() {
    fireworksCtx.clearRect(0, 0, rect.width, rect.height);
    fireworksCtx.globalCompositeOperation = "lighter";

    fireworkParticles.forEach((particle) => {
      particle.age += 1;
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += 0.045;
      particle.vx *= 0.987;
      particle.vy *= 0.987;

      const alpha = Math.max(0, 1 - particle.age / particle.life);
      fireworksCtx.globalAlpha = alpha;
      fireworksCtx.fillStyle = particle.color;
      fireworksCtx.beginPath();
      fireworksCtx.arc(particle.x, particle.y, particle.size * alpha, 0, Math.PI * 2);
      fireworksCtx.fill();
    });

    fireworksCtx.globalAlpha = 1;
    fireworksCtx.globalCompositeOperation = "source-over";
    fireworkParticles = fireworkParticles.filter((particle) => particle.age < particle.life);

    if (fireworkParticles.length) {
      fireworkFrame = requestAnimationFrame(animateFireworks);
      return;
    }

    fireworksCtx.clearRect(0, 0, rect.width, rect.height);
    fireworkFrame = null;
  }

  animateFireworks();
}

function slugify(text) {
  return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || `topic-${Date.now()}`;
}

function shuffle(array) {
  for (let index = array.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [array[index], array[randomIndex]] = [array[randomIndex], array[index]];
  }
}

function renderTopics() {
  topicSelect.replaceChildren();
  topicMenu.replaceChildren();
  Object.entries(topics).forEach(([key, topic]) => {
    const index = topicSelect.options.length + 1;
    const option = document.createElement("option");
    option.value = key;
    option.textContent = topic.label;
    topicSelect.append(option);

    const button = document.createElement("button");
    const number = document.createElement("span");
    const label = document.createElement("span");

    button.className = "topic-option";
    button.type = "button";
    button.role = "option";
    button.dataset.topic = key;
    number.className = "topic-index";
    number.textContent = String(index).padStart(2, "0");
    label.className = "topic-label";
    label.textContent = topic.label;
    button.append(number, label);
    button.addEventListener("click", () => {
      topicSelect.value = key;
      topicMenu.hidden = true;
      topicButton.setAttribute("aria-expanded", "false");
      loadTopic(key);
    });
    topicMenu.append(button);
  });
  updateTopicButton();
}

function updateTopicButton() {
  const entries = Object.entries(topics);
  const selectedIndex = Math.max(0, entries.findIndex(([key]) => key === topicSelect.value));
  const selected = entries[selectedIndex];
  if (!selected) return;

  topicButton.replaceChildren();
  const number = document.createElement("span");
  const label = document.createElement("span");
  number.className = "topic-index";
  number.textContent = String(selectedIndex + 1).padStart(2, "0");
  label.className = "topic-label";
  label.textContent = selected[1].label;
  topicButton.append(number, label);

  [...topicMenu.children].forEach((button) => {
    const active = button.dataset.topic === selected[0];
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  });
}

function syncLineNumbers() {
  const lineCount = Math.max(1, vocabInput.value.split("\n").length);
  const current = vocabLineNumbers.children.length;

  if (current < lineCount) {
    for (let index = current + 1; index <= lineCount; index += 1) {
      const item = document.createElement("li");
      item.textContent = String(index).padStart(2, "0");
      vocabLineNumbers.append(item);
    }
  } else if (current > lineCount) {
    while (vocabLineNumbers.children.length > lineCount) {
      vocabLineNumbers.lastElementChild.remove();
    }
  }

  vocabLineNumbers.scrollTop = vocabInput.scrollTop;
}

function formatVocabLine(entry) {
  return `${entry.en} - ${entry.vi}`;
}

function parseVocabLine(line) {
  const parts = line.split(/\s[-=|:]\s|[-=|:]/);
  const en = (parts[0] || "").trim();
  const vi = parts.slice(1).join(" - ").trim();
  const color = vocabularyColors[en.toLowerCase()];
  return en ? { en, vi: vi || "Chưa có nghĩa tiếng Việt", color } : null;
}

function parseVocabulary() {
  return vocabInput.value
    .split(/\n+/)
    .map((line) => parseVocabLine(line.trim()))
    .filter(Boolean)
    .slice(0, 80);
}

function loadTopic(topicKey) {
  const topic = topics[topicKey];
  if (!topic) return;
  topicSelect.value = topicKey;
  updateTopicButton();
  vocabInput.value = topic.words.map(([en, vi]) => formatVocabLine({ en, vi })).join("\n");
  syncLineNumbers();
  itemKey = "";
  lastResult = null;
  resultEl.textContent = "--";
  translationEl.textContent = "";
  drawWheel();
}

function syncItems() {
  if (activeMode === "number") {
    let min = Number.parseInt(minInput.value, 10);
    let max = Number.parseInt(maxInput.value, 10);

    if (Number.isNaN(min)) min = 1;
    if (Number.isNaN(max)) max = min + 9;
    if (max < min) [min, max] = [max, min];

    const total = clamp(max - min + 1, 2, 80);
    const nextKey = `number:${min}:${total}`;

    if (nextKey !== itemKey) {
      items = Array.from({ length: total }, (_, index) => ({ text: String(min + index), vi: "" }));
      itemKey = nextKey;
    }

    minInput.value = min;
    maxInput.value = min + total - 1;
    return;
  }

  allVocab = parseVocabulary();
  if (allVocab.length < 2) {
    loadTopic("animals");
    allVocab = parseVocabulary();
  }

  let selected = [...allVocab];
  const limit = clamp(Number.parseInt(wordLimitInput.value, 10) || 8, 2, selected.length);
  wordLimitInput.value = limit;

  if (wordOrderSelect.value === "random") {
    shuffle(selected);
  } else if (wordOrderSelect.value === "bottom") {
    selected.reverse();
  }

  selected = selected.slice(0, limit);
  const nextKey = `vocab:${wordOrderSelect.value}:${limit}:${selected.map((item) => `${item.en}/${item.vi}`).join("|")}`;

  if (nextKey !== itemKey) {
    items = selected.map((item) => ({ text: item.en, vi: item.vi, color: item.color }));
    itemKey = nextKey;
  }
}

function readableTextColor(background) {
  if (!background || !background.startsWith("#")) return "#ffffff";
  const hex = background.slice(1);
  const full = hex.length === 3 ? hex.split("").map((value) => value + value).join("") : hex;
  const red = Number.parseInt(full.slice(0, 2), 16);
  const green = Number.parseInt(full.slice(2, 4), 16);
  const blue = Number.parseInt(full.slice(4, 6), 16);
  const luminance = (0.299 * red + 0.587 * green + 0.114 * blue) / 255;
  return luminance > 0.62 ? "#172026" : "#ffffff";
}

function drawLabel(text, radius, count) {
  const value = String(text);
  const maxWidth = Math.max(70, radius * 0.42);
  let fontSize = count > 36 ? 18 : 28;

  if (activeMode === "vocab") {
    fontSize = count > 26 ? 15 : 22;
  }

  ctx.font = `800 ${fontSize}px Inter, Arial, sans-serif`;
  while (ctx.measureText(value).width > maxWidth && fontSize > 11) {
    fontSize -= 1;
    ctx.font = `800 ${fontSize}px Inter, Arial, sans-serif`;
  }

  ctx.fillText(value, radius - 34, 0);
}

function drawWheel() {
  syncItems();
  const size = canvas.width;
  const center = size / 2;
  const radius = center - 18;
  const segment = (Math.PI * 2) / items.length;
  const palette = palettes[paletteIndex];

  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.translate(center, center);
  ctx.rotate(rotation);

  items.forEach((item, index) => {
    const start = index * segment - Math.PI / 2;
    const end = start + segment;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, radius, start, end);
    ctx.closePath();
    const segmentColor = item.color || palette[index % palette.length];
    ctx.fillStyle = segmentColor;
    ctx.fill();

    ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.save();
    ctx.rotate(start + segment / 2);
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillStyle = readableTextColor(segmentColor);
    ctx.shadowColor = ctx.fillStyle === "#ffffff" ? "rgba(0, 0, 0, 0.32)" : "rgba(255, 255, 255, 0.38)";
    ctx.shadowBlur = 5;
    drawLabel(item.text, radius, items.length);
    ctx.restore();
  });

  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.lineWidth = 16;
  ctx.strokeStyle = "#172026";
  ctx.stroke();
  ctx.restore();
}

function addHistory(value) {
  const item = document.createElement("li");
  const result = document.createElement("strong");
  const time = document.createElement("time");
  const now = new Date();

  result.textContent = value.vi ? `${value.text} - ${value.vi}` : value.text;
  time.textContent = now.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
  item.append(result, time);
  historyEl.prepend(item);

  while (historyEl.children.length > 10) {
    historyEl.lastElementChild.remove();
  }
}

function speakWord(word) {
  if (!word || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-US";
  utterance.rate = 0.82;
  window.speechSynthesis.speak(utterance);
}

function spin() {
  if (isSpinning) return;

  syncItems();
  isSpinning = true;
  spinButton.disabled = true;
  centerSpinButton.disabled = true;
  shuffleButton.disabled = true;
  resultEl.textContent = "--";
  translationEl.textContent = "";
  startSuspenseSound();

  const chosenIndex = Math.floor(Math.random() * items.length);
  const segment = (Math.PI * 2) / items.length;
  const current = rotation % (Math.PI * 2);
  const targetAngle = Math.PI * 2 - (chosenIndex * segment + segment / 2);
  const extraTurns = 5 + Number(speedInput.value);
  const target = rotation - current + extraTurns * Math.PI * 2 + targetAngle;
  const duration = 2600 + Number(speedInput.value) * 170;
  const start = performance.now();
  const initial = rotation;

  function animate(time) {
    const progress = clamp((time - start) / duration, 0, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    rotation = initial + (target - initial) * eased;
    drawWheel();

    if (progress < 1) {
      requestAnimationFrame(animate);
      return;
    }

    const value = items[chosenIndex];
    stopSuspenseSound();
    playWinSound();
    launchFireworks();
    lastResult = value;
    resultEl.textContent = value.text;
    translationEl.textContent = activeMode === "vocab" ? value.vi : "";
    addHistory(value);
    if (activeMode === "vocab") speakWord(value.text);
    isSpinning = false;
    spinButton.disabled = false;
    centerSpinButton.disabled = false;
    shuffleButton.disabled = false;
  }

  requestAnimationFrame(animate);
}

function shuffleWheel() {
  if (isSpinning) return;
  paletteIndex = (paletteIndex + 1) % palettes.length;
  shuffle(items);
  rotation += Math.PI / items.length;
  drawWheel();
}

function setMode(mode) {
  if (isSpinning || mode === activeMode) return;
  activeMode = mode;
  itemKey = "";
  lastResult = null;
  resultEl.textContent = "--";
  translationEl.textContent = "";
  historyEl.replaceChildren();

  tabButtons.forEach((button) => {
    const isActive = button.dataset.mode === mode;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  numberPanel.hidden = mode !== "number";
  vocabPanel.hidden = mode !== "vocab";
  numberPanel.classList.toggle("active", mode === "number");
  vocabPanel.classList.toggle("active", mode === "vocab");
  drawWheel();
}

function addTopic() {
  const label = newTopicNameInput.value.trim();
  const words = parseVocabulary();
  if (!label || words.length < 2) return;

  let key = slugify(label);
  let suffix = 2;
  while (topics[key]) {
    key = `${slugify(label)}-${suffix}`;
    suffix += 1;
  }

  topics[key] = {
    label,
    words: words.map((item) => [item.en, item.vi])
  };
  renderTopics();
  topicSelect.value = key;
  newTopicNameInput.value = "";
  loadTopic(key);
}

[minInput, maxInput, wordLimitInput].forEach((input) => {
  input.addEventListener("change", () => {
    if (isSpinning) return;
    itemKey = "";
    lastResult = null;
    resultEl.textContent = "--";
    translationEl.textContent = "";
    drawWheel();
  });
});

tabButtons.forEach((button) => {
  button.addEventListener("click", () => setMode(button.dataset.mode));
});

topicButton.addEventListener("click", () => {
  topicMenu.hidden = !topicMenu.hidden;
  topicButton.setAttribute("aria-expanded", String(!topicMenu.hidden));
});
document.addEventListener("click", (event) => {
  if (!event.target.closest("#topicPicker")) {
    topicMenu.hidden = true;
    topicButton.setAttribute("aria-expanded", "false");
  }
});
topicSelect.addEventListener("change", () => loadTopic(topicSelect.value));
wordOrderSelect.addEventListener("change", () => {
  itemKey = "";
  resultEl.textContent = "--";
  translationEl.textContent = "";
  drawWheel();
});
vocabInput.addEventListener("input", () => {
  if (isSpinning) return;
  syncLineNumbers();
  itemKey = "";
  lastResult = null;
  resultEl.textContent = "--";
  translationEl.textContent = "";
  drawWheel();
});
vocabInput.addEventListener("scroll", syncLineNumbers);

addTopicButton.addEventListener("click", addTopic);
speakButton.addEventListener("click", () => {
  if (activeMode === "vocab" && lastResult) speakWord(lastResult.text);
});
spinButton.addEventListener("click", spin);
centerSpinButton.addEventListener("click", spin);
wheelShell.addEventListener("click", (event) => {
  if (event.target.closest("button")) return;
  spin();
});
shuffleButton.addEventListener("click", shuffleWheel);
clearHistoryButton.addEventListener("click", () => {
  historyEl.replaceChildren();
});
window.addEventListener("resize", resizeFireworksCanvas);

renderTopics();
loadTopic("animals");
setMode("number");
