const SUPABASE_URL = "https://hifixzcvrjymetxxtvlp.supabase.co";

const SUPABASE_KEY = "sb_publishable_XbHLlO1T3pbbAWK973jHAg_lJSOrF9m";

const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

const $ = id => document.getElementById(id);

let selectedMode = "3";
let playerName = "";
let roomCode = "";
let playerNumber = 1;
let board = [];
let scores = [0, 0];
let currentTurn = 1;
let canMove = false;
let roundFinished = false;

const words = [
  ["Xin chào", "hello"],
  ["Cảm ơn", "thank you"],
  ["Gia đình", "family"],
  ["Trường học", "school"],
  ["Quyển sách", "book"],
  ["Bạn bè", "friends"],
  ["Hạnh phúc", "happy"],
  ["Buổi sáng", "morning"],
  ["Nước", "water"],
  ["Món ăn", "food"],
  ["Con mèo", "cat"],
  ["Con chó", "dog"],
  ["Xinh đẹp", "beautiful"],
  ["Nhanh", "fast"],
  ["Chậm", "slow"],
  ["Chúc may mắn", "good luck"]
];

let currentQuestion = null;

document.querySelectorAll(".mode").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".mode").forEach(b =>
      b.classList.remove("active")
    );

    button.classList.add("active");
    selectedMode = button.dataset.mode;
  });
});

function showMessage(text) {
  $("message").textContent = text;
}

function createCode() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

$("createBtn").addEventListener("click", () => {
  playerName = $("playerName").value.trim();

  if (!playerName) {
    showMessage("Bạn hãy nhập tên trước nhé!");
    return;
  }

  playerNumber = 1;
  roomCode = createCode();

  $("code").textContent = roomCode;
  $("waitingText").textContent =
    "Đang chờ người chơi thứ hai...";

  $("home").classList.add("hidden");
  $("waiting").classList.remove("hidden");

  localStorage.setItem("englishBattleRoom", JSON.stringify({
    roomCode,
    selectedMode,
    playerName
  }));

  showMessage("");
});

$("joinBtn").addEventListener("click", () => {
  playerName = $("playerName").value.trim();
  roomCode = $("roomCode").value.trim().toUpperCase();

  if (!playerName || !roomCode) {
    showMessage("Nhập tên và mã phòng nhé!");
    return;
  }

  showMessage(
    "Chức năng phòng online sẽ được kết nối ở bước tiếp theo."
  );
});

$("copyBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(roomCode);
    $("waitingText").textContent = "Đã sao chép mã phòng!";
  } catch {
    $("waitingText").textContent =
      "Mã phòng của bạn: " + roomCode;
  }
});

function startGame() {
  $("waiting").classList.add("hidden");
  $("game").classList.remove("hidden");

  $("name1").textContent = playerName;
  $("name2").textContent = "Đối thủ";

  scores = [0, 0];
  currentTurn = 1;
  roundFinished = false;

  resetBoard();
  newQuestion();
  updateGame();
}

function resetBoard() {
  const size = Number(selectedMode);
  board = Array(size * size).fill("");

  const boardElement = $("board");
  boardElement.innerHTML = "";

  boardElement.className =
    size === 3 ? "board" : "board large";

  boardElement.style.gridTemplateColumns =
    `repeat(${size}, 1fr)`;

  board.forEach((value, index) => {
    const cell = document.createElement("button");

    cell.className = "cell";
    cell.textContent = value;

    cell.addEventListener("click", () => {
      makeMove(index);
    });

    boardElement.appendChild(cell);
  });
}

function newQuestion() {
  currentQuestion =
    words[Math.floor(Math.random() * words.length)];

  $("word").textContent = currentQuestion[0];
  $("answer").value = "";
  $("answerMessage").textContent = "";
}

function updateGame() {
  $("score1").textContent = scores[0];
  $("score2").textContent = scores[1];

  $("turn").textContent =
    currentTurn === playerNumber
      ? "Đến lượt bạn!"
      : "Đang chờ đối thủ...";

  document.querySelectorAll(".cell").forEach((cell, index) => {
    cell.textContent = board[index];

    cell.disabled =
      !canMove ||
      currentTurn !== playerNumber ||
      !!board[index] ||
      roundFinished;
  });
}

$("answerBtn").addEventListener("click", checkAnswer);

$("answer").addEventListener("keydown", event => {
  if (event.key === "Enter") checkAnswer();
});

function checkAnswer() {
  if (currentTurn !== playerNumber) {
    $("answerMessage").textContent =
      "Chưa đến lượt bạn!";
    return;
  }

  if (roundFinished) return;

  const answer = $("answer").value
    .trim()
    .toLowerCase()
    .replace(/[.!?]/g, "")
    .replace(/\s+/g, " ");

  const correct = currentQuestion[1];

  if (answer === correct) {
    canMove = true;
    scores[playerNumber - 1] += 1;

    $("answerMessage").textContent =
      "Chính xác! Hãy chọn một ô để đánh.";

    updateGame();
  } else {
    $("answerMessage").textContent =
      "Chưa đúng, thử lại nhé!";
  }

  $("answer").value = "";
}

function makeMove(index) {
  if (!canMove || roundFinished) return;
  if (currentTurn !== playerNumber || board[index]) return;

  board[index] = playerNumber === 1 ? "X" : "O";

  canMove = false;

  updateGame();

  if (checkWinner(index)) {
    roundFinished = true;

    $("winner").textContent =
      playerName + " chiến thắng!";

    $("result").classList.remove("hidden");
    return;
  }

  if (board.every(cell => cell !== "")) {
    roundFinished = true;

    $("winner").textContent = "Ván đấu hòa!";

    $("result").classList.remove("hidden");
    return;
  }

  currentTurn = currentTurn === 1 ? 2 : 1;

  newQuestion();
  updateGame();
}

function checkWinner(lastIndex) {
  const size = Number(selectedMode);
  const needed = size === 3 ? 3 : 5;

  const row = Math.floor(lastIndex / size);
  const col = lastIndex % size;
  const mark = board[lastIndex];

  const directions = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1]
  ];

  for (const [dr, dc] of directions) {
    let count = 1;

    for (const sign of [-1, 1]) {
      let r = row + dr * sign;
      let c = col + dc * sign;

      while (
        r >= 0 && r < size &&
        c >= 0 && c < size &&
        board[r * size + c] === mark
      ) {
        count++;
        r += dr * sign;
        c += dc * sign;
      }
    }

    if (count >= needed) return true;
  }

  return false;
}

$("againBtn").addEventListener("click", () => {
  if (!roundFinished) return;

  $("result").classList.add("hidden");

  resetBoard();

  currentTurn = 1;
  roundFinished = false;
  canMove = false;

  newQuestion();
  updateGame();
});
