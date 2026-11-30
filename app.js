const SUPABASE_URL = "https://hifixzcvrjymetxxtvlp.supabase.co";
const SUPABASE_KEY = "sb_publishable_XbHLlO1T3pbbAWK973jHAg_lJSOrF9m";
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const $ = id => document.getElementById(id);

let selectedMode = "3";
let playerName = "";
let roomCode = "";
let playerNumber = 1;
let room = null;
let lastQuestion = -1;
let channel = null;

const words = [
  // dễ
  ["Xin chào", "hello"],
  ["Cảm ơn", "thank you"],
  ["Gia đình", "family"],
  ["Trường học", "school"],
  ["Quyển sách", "book"],
  ["Bạn bè", "friends"],
  ["Hạnh phúc", "happy"],
  ["Buổi sáng", "morning"],
  ["Con mèo", "cat"],
  ["Con chó", "dog"],
  ["Chúc may mắn", "good luck"],
  // khó
  ["Kiên nhẫn", "patience"],
  ["Thành tựu", "achievement"],
  ["Môi trường", "environment"],
  ["Kinh nghiệm", "experience"],
  ["Trách nhiệm", "responsibility"],
  ["Tự tin", "confident"],
  ["Sáng tạo", "creative"],
  ["Quyết tâm", "determination"],
  ["Cơ hội", "opportunity"],
  ["Thách thức", "challenge"],
  ["Phát triển", "develop|development"],
  ["Tưởng tượng", "imagine|imagination"],
  ["Khó khăn", "difficulty"],
  ["Thành công", "success"],
  ["Thất bại", "failure"],
  ["Ngạc nhiên", "surprised"],
  ["Lịch sự", "polite"],
  ["Hào phóng", "generous"],
  ["Trung thực", "honest"],
  ["Tò mò", "curious"],
  ["Cô đơn", "lonely"],
  ["Biết ơn", "grateful"],
  ["Nguy hiểm", "dangerous"],
  ["Quan trọng", "important"],
  ["Tuyệt vời", "wonderful|amazing"],
  ["Bí mật", "secret"],
  ["Phiêu lưu", "adventure"],
  ["Cuộc họp", "meeting"],
  ["Chính phủ", "government"],
  ["Nền kinh tế", "economy"],
  ["Sức khỏe", "health"],
  ["Giáo dục", "education"],
  ["Công nghệ", "technology"],
  ["Văn hóa", "culture"],
  ["Truyền thống", "tradition"],
  ["Tình bạn", "friendship"],
  ["Tự do", "freedom"],
  ["Hòa bình", "peace"],
  ["Ô nhiễm", "pollution"],
  ["Khí hậu", "climate"],
  ["Thiên nhiên", "nature"],
  ["Vũ trụ", "universe"],
  ["Khoa học", "science"],
  ["Phát minh", "invention"],
  ["Thư viện", "library"],
  ["Bệnh viện", "hospital"],
  ["Sân bay", "airport"],
  ["Thói quen", "habit"],
  ["Lời khuyên", "advice"],
  ["Sự khác biệt", "difference"],
  ["Hoàn hảo", "perfect"],
  ["Bất ngờ", "unexpected"],
  ["Dũng cảm", "brave|courageous"],
  ["Khiêm tốn", "humble|modest"],
  ["Lười biếng", "lazy"],
  ["Chăm chỉ", "hardworking|diligent"],
  ["Thông minh", "intelligent|smart|clever"],
  ["Mệt mỏi", "tired|exhausted"],
  ["Tự hào", "proud"],
  ["Ghen tị", "jealous|envious"],
  ["Hối hận", "regret"],
  ["Hy vọng", "hope"],
  ["Ước mơ", "dream"],
  // động vật
  ["Con voi", "elephant"],
  ["Con hổ", "tiger"],
  ["Con sư tử", "lion"],
  ["Con khỉ", "monkey"],
  ["Con thỏ", "rabbit"],
  ["Con chim", "bird"],
  ["Con ngựa", "horse"],
  ["Con rắn", "snake"],
  ["Con bướm", "butterfly"],
  ["Cá heo", "dolphin"],
  ["Cá mập", "shark"],
  ["Con gấu", "bear"],
  ["Con cáo", "fox"],
  ["Con cú", "owl"],
  // đồ ăn
  ["Bánh mì", "bread"],
  ["Phô mai", "cheese"],
  ["Trái cây", "fruit"],
  ["Rau củ", "vegetables"],
  ["Bữa sáng", "breakfast"],
  ["Bữa trưa", "lunch"],
  ["Bữa tối", "dinner"],
  ["Đường", "sugar"],
  ["Muối", "salt"],
  ["Sữa", "milk"],
  ["Trứng", "egg"],
  ["Thịt", "meat"],
  ["Cơm", "rice"],
  ["Nước cam", "orange juice"],
  ["Kem", "ice cream"],
  // nghề nghiệp
  ["Bác sĩ", "doctor"],
  ["Giáo viên", "teacher"],
  ["Kỹ sư", "engineer"],
  ["Luật sư", "lawyer"],
  ["Nhà báo", "journalist|reporter"],
  ["Phi công", "pilot"],
  ["Đầu bếp", "chef|cook"],
  ["Nông dân", "farmer"],
  ["Cảnh sát", "police officer|policeman|police"],
  ["Y tá", "nurse"],
  ["Nhà khoa học", "scientist"],
  ["Họa sĩ", "painter|artist"],
  ["Ca sĩ", "singer"],
  ["Kiến trúc sư", "architect"],
  ["Lính cứu hỏa", "firefighter"],
  // tính từ khó
  ["Phi thường", "extraordinary"],
  ["Mong manh", "fragile"],
  ["Bền bỉ", "durable|resilient"],
  ["Cẩn thận", "careful"],
  ["Liều lĩnh", "reckless"],
  ["Bướng bỉnh", "stubborn"],
  ["Tham lam", "greedy"],
  ["Nhút nhát", "shy|timid"],
  ["Hoài nghi", "skeptical|sceptical"],
  ["Lạc quan", "optimistic"],
  ["Bi quan", "pessimistic"],
  ["Khôn ngoan", "wise"],
  ["Ngây thơ", "naive|innocent"],
  ["Kiên trì", "persistent"],
  ["Linh hoạt", "flexible"],
  ["Hiệu quả", "efficient|effective"],
  ["Đáng tin cậy", "reliable|trustworthy"],
  ["Bền vững", "sustainable"],
  ["Tinh tế", "subtle"],
  ["Mơ hồ", "vague|ambiguous"],
  ["Hiển nhiên", "obvious"],
  ["Phức tạp", "complicated|complex"],
  ["Đơn giản", "simple"],
  ["Hiếm", "rare"],
  ["Cổ xưa", "ancient"],
  ["Hiện đại", "modern"],
  ["Khổng lồ", "huge|giant|enormous"],
  ["Nhỏ bé", "tiny|small"],
  // động từ
  ["Giải quyết", "solve|resolve"],
  ["Thuyết phục", "persuade|convince"],
  ["Cải thiện", "improve"],
  ["Đạt được", "achieve|obtain"],
  ["Từ chối", "refuse|decline|reject"],
  ["Chấp nhận", "accept"],
  ["So sánh", "compare"],
  ["Khám phá", "discover|explore"],
  ["Xây dựng", "build|construct"],
  ["Bảo vệ", "protect|defend"],
  ["Tránh", "avoid"],
  ["Hứa", "promise"],
  ["Tha thứ", "forgive"],
  ["Phàn nàn", "complain"],
  ["Ngưỡng mộ", "admire"],
  ["Thừa nhận", "admit"],
  ["Cân nhắc", "consider"],
  ["Đề nghị", "suggest|propose"],
  ["Ngăn chặn", "prevent|stop"],
  ["Cống hiến", "devote|dedicate"],
  ["Tranh luận", "argue|debate"],
  ["Tiết kiệm", "save"],
  ["Lãng phí", "waste"],
  // danh từ trừu tượng, công việc
  ["Nỗ lực", "effort"],
  ["Nhiệm vụ", "mission|task"],
  ["Sự thật", "truth|fact"],
  ["Lòng tin", "trust"],
  ["Danh tiếng", "reputation"],
  ["Ảnh hưởng", "influence"],
  ["Sự lựa chọn", "choice"],
  ["Quyết định", "decision"],
  ["Mục tiêu", "goal|target|objective"],
  ["Kế hoạch", "plan"],
  ["Bằng chứng", "evidence|proof"],
  ["Lợi ích", "benefit|advantage"],
  ["Rủi ro", "risk"],
  ["Ngân sách", "budget"],
  ["Lợi nhuận", "profit"],
  ["Thu nhập", "income"],
  ["Khoản nợ", "debt"],
  ["Hợp đồng", "contract"],
  ["Cuộc phỏng vấn", "interview"],
  ["Đồng nghiệp", "colleague|coworker"],
  ["Hàng xóm", "neighbor|neighbour"],
  ["Khách hàng", "customer|client"],
  // du lịch, thiên nhiên
  ["Du khách", "tourist"],
  ["Hành lý", "luggage|baggage"],
  ["Hộ chiếu", "passport"],
  ["Chuyến bay", "flight"],
  ["Khách sạn", "hotel"],
  ["Bản đồ", "map"],
  ["Cây cầu", "bridge"],
  ["Ngọn núi", "mountain"],
  ["Thung lũng", "valley"],
  ["Sa mạc", "desert"],
  ["Cơn bão", "storm|typhoon"],
  ["Động đất", "earthquake"],
  ["Lũ lụt", "flood"],
  ["Hạn hán", "drought"],
  ["Cầu vồng", "rainbow"],
  ["Mặt trăng", "moon"],
  ["Ngôi sao", "star"],
  ["Hành tinh", "planet"],
  ["Mặt trời", "sun"],
  // công nghệ
  ["Mật khẩu", "password"],
  ["Ứng dụng", "app|application"],
  ["Màn hình", "screen"],
  ["Bàn phím", "keyboard"],
  ["Trí tuệ nhân tạo", "artificial intelligence"],
  ["Dữ liệu", "data"],
  ["Thông tin", "information"],
  ["Phần mềm", "software"]
];

/* ---------- tiện ích ---------- */

function showMessage(text) {
  $("message").textContent = text;
}

function createCode() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

function randomQuestion(exclude = -1) {
  let i;
  do {
    i = Math.floor(Math.random() * words.length);
  } while (i === exclude && words.length > 1);
  return i;
}

function emptyBoard(mode) {
  const size = Number(mode);
  return Array(size * size).fill("");
}

/* ---------- chọn chế độ ---------- */

document.querySelectorAll(".mode").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".mode").forEach(b =>
      b.classList.remove("active")
    );
    button.classList.add("active");
    selectedMode = button.dataset.mode;
  });
});

/* ---------- tạo phòng ---------- */

$("createBtn").addEventListener("click", async () => {
  playerName = $("playerName").value.trim();

  if (!playerName) {
    showMessage("Bạn hãy nhập tên trước nhé!");
    return;
  }

  showMessage("Đang tạo phòng...");

  let data = null;

  for (let attempt = 0; attempt < 5 && !data; attempt++) {
    const result = await db
      .from("rooms")
      .insert({
        code: createCode(),
        mode: Number(selectedMode),
        p1_name: playerName,
        board: emptyBoard(selectedMode),
        question_idx: randomQuestion(),
        status: "waiting"
      })
      .select()
      .single();

    if (!result.error) data = result.data;
  }

  if (!data) {
    showMessage("Không tạo được phòng, thử lại nhé!");
    return;
  }

  playerNumber = 1;
  roomCode = data.code;

  $("code").textContent = roomCode;
  $("waitingText").textContent = "Đang chờ người chơi thứ hai...";
  $("home").classList.add("hidden");
  $("waiting").classList.remove("hidden");

  showMessage("");
  subscribeRoom();
  render(data);
});

/* ---------- vào phòng ---------- */

$("joinBtn").addEventListener("click", async () => {
  playerName = $("playerName").value.trim();
  const code = $("roomCode").value.trim().toUpperCase();

  if (!playerName || !code) {
    showMessage("Nhập tên và mã phòng nhé!");
    return;
  }

  showMessage("Đang vào phòng...");

  const found = await db
    .from("rooms")
    .select()
    .eq("code", code)
    .maybeSingle();

  if (found.error || !found.data) {
    showMessage("Không tìm thấy phòng này!");
    return;
  }

  if (found.data.p2_name) {
    showMessage("Phòng đã đủ 2 người!");
    return;
  }

  // chỉ cập nhật nếu chưa ai khác vào trước
  const joined = await db
    .from("rooms")
    .update({ p2_name: playerName, status: "playing" })
    .eq("code", code)
    .is("p2_name", null)
    .select();

  if (joined.error || !joined.data || joined.data.length === 0) {
    showMessage("Không vào được phòng, thử lại nhé!");
    return;
  }

  playerNumber = 2;
  roomCode = code;

  showMessage("");
  subscribeRoom();
  render(joined.data[0]);
});

$("copyBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(roomCode);
    $("waitingText").textContent = "Đã sao chép mã phòng!";
  } catch {
    $("waitingText").textContent = "Mã phòng của bạn: " + roomCode;
  }
});

/* ---------- realtime ---------- */

function subscribeRoom() {
  if (channel) db.removeChannel(channel);

  channel = db
    .channel("room-" + roomCode)
    .on(
      "postgres_changes",
      {
        event: "UPDATE",
        schema: "public",
        table: "rooms",
        filter: `code=eq.${roomCode}`
      },
      payload => render(payload.new)
    )
    .subscribe();
}

/* ---------- hiển thị ---------- */

function buildBoard(size, length) {
  const boardElement = $("board");
  boardElement.innerHTML = "";
  boardElement.className = size === 3 ? "board" : "board large";
  boardElement.style.gridTemplateColumns = `repeat(${size}, 1fr)`;

  for (let i = 0; i < length; i++) {
    const cell = document.createElement("button");
    cell.className = "cell";
    cell.addEventListener("click", () => makeMove(i));
    boardElement.appendChild(cell);
  }
}

function render(r) {
  room = r;
  selectedMode = String(r.mode);

  if (r.status === "waiting") return;

  $("home").classList.add("hidden");
  $("waiting").classList.add("hidden");
  $("game").classList.remove("hidden");

  const size = Number(r.mode);

  if ($("board").children.length !== r.board.length) {
    buildBoard(size, r.board.length);
  }

  $("name1").textContent = r.p1_name || "Người chơi 1";
  $("name2").textContent = r.p2_name || "Đối thủ";
  $("score1").textContent = r.wins[0];
  $("score2").textContent = r.wins[1];

  // câu hỏi mới
  if (r.question_idx !== lastQuestion) {
    lastQuestion = r.question_idx;
    $("word").textContent = words[r.question_idx][0];
    $("answer").value = "";
    $("answerMessage").textContent = "";
  }

  const playing = r.status === "playing";
  const myTurn = playing && r.mover === playerNumber;

  if (!playing) {
    $("turn").textContent = "Ván đã kết thúc";
  } else if (r.mover === null) {
    $("turn").textContent = "Trả lời đúng trước để được đánh!";
  } else if (myTurn) {
    $("turn").textContent = "Bạn được đánh! Hãy chọn một ô.";
  } else {
    $("turn").textContent = "Đối thủ đang chọn ô...";
  }

  $("answer").disabled = !playing || r.mover !== null;
  $("answerBtn").disabled = !playing || r.mover !== null;

  document.querySelectorAll(".cell").forEach((cell, index) => {
    cell.textContent = r.board[index];
    cell.className = "cell" + (r.board[index] === "X" ? " x" : r.board[index] === "O" ? " o" : "");
    cell.disabled = !myTurn || !!r.board[index];
  });

  // kết quả
  if (r.status === "finished") {
    if (r.winner === 0) {
      $("winner").textContent = "Ván đấu hòa!";
    } else {
      const name = r.winner === 1 ? r.p1_name : r.p2_name;
      $("winner").textContent = name + " chiến thắng!";
    }

    const ready = r.ready || [];
    $("readyText").textContent = ready.includes(playerNumber)
      ? "Đang chờ đối thủ xác nhận..."
      : "";

    $("result").classList.remove("hidden");

    // người chơi 1 chịu trách nhiệm bắt đầu ván mới khi cả hai đã sẵn sàng
    if (playerNumber === 1 && ready.includes(1) && ready.includes(2)) {
      startNextRound();
    }
  } else {
    $("result").classList.add("hidden");
  }
}

/* ---------- trả lời: ai đúng trước được đánh ---------- */

$("answerBtn").addEventListener("click", checkAnswer);

$("answer").addEventListener("keydown", event => {
  if (event.key === "Enter") checkAnswer();
});

async function checkAnswer() {
  if (!room || room.status !== "playing") return;

  if (room.mover !== null) {
    $("answerMessage").textContent =
      room.mover === playerNumber
        ? "Bạn được đánh rồi, chọn một ô nhé!"
        : "Đối thủ đã trả lời trước!";
    return;
  }

  const answer = $("answer").value
    .trim()
    .toLowerCase()
    .replace(/[.!?]/g, "")
    .replace(/\s+/g, " ");

  const accepted = words[room.question_idx][1].split("|");

  if (!accepted.includes(answer)) {
    $("answerMessage").textContent = "Chưa đúng, thử lại nhé!";
    $("answer").value = "";
    return;
  }

  // Supabase quyết định ai nhanh hơn: chỉ ghi được khi mover còn null
  const result = await db
    .from("rooms")
    .update({ mover: playerNumber })
    .eq("code", roomCode)
    .eq("status", "playing")
    .is("mover", null)
    .select();

  if (result.error) {
    $("answerMessage").textContent = "Có lỗi, thử lại nhé!";
    return;
  }

  if (!result.data || result.data.length === 0) {
    $("answerMessage").textContent = "Đối thủ nhanh hơn rồi!";
    return;
  }

  $("answerMessage").textContent = "Chính xác! Hãy chọn một ô để đánh.";
  render(result.data[0]);
}

/* ---------- đánh cờ ---------- */

async function makeMove(index) {
  if (!room || room.status !== "playing") return;
  if (room.mover !== playerNumber || room.board[index]) return;

  const newBoard = [...room.board];
  newBoard[index] = playerNumber === 1 ? "X" : "O";

  let changes;

  if (checkWinner(newBoard, index, Number(room.mode))) {
    const wins = [...room.wins];
    wins[playerNumber - 1] += 1;

    changes = {
      board: newBoard,
      status: "finished",
      winner: playerNumber,
      wins,
      mover: null,
      ready: []
    };
  } else if (newBoard.every(cell => cell !== "")) {
    changes = {
      board: newBoard,
      status: "finished",
      winner: 0,
      mover: null,
      ready: []
    };
  } else {
    changes = {
      board: newBoard,
      mover: null,
      question_idx: randomQuestion(room.question_idx)
    };
  }

  const result = await db
    .from("rooms")
    .update(changes)
    .eq("code", roomCode)
    .eq("mover", playerNumber)
    .eq("status", "playing")
    .select();

  if (!result.error && result.data && result.data.length > 0) {
    render(result.data[0]);
  }
}

function checkWinner(board, lastIndex, size) {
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

/* ---------- chơi tiếp: cả hai cùng xác nhận ---------- */

$("againBtn").addEventListener("click", async () => {
  if (!room || room.status !== "finished") return;

  for (let attempt = 0; attempt < 3; attempt++) {
    const latest = await db
      .from("rooms")
      .select()
      .eq("code", roomCode)
      .single();

    if (latest.error) return;

    const ready = latest.data.ready || [];

    if (ready.includes(playerNumber)) {
      render(latest.data);
      return;
    }

    await db
      .from("rooms")
      .update({ ready: [...ready, playerNumber] })
      .eq("code", roomCode);
  }
});

async function startNextRound() {
  await db
    .from("rooms")
    .update({
      board: emptyBoard(room.mode),
      status: "playing",
      winner: null,
      mover: null,
      ready: [],
      question_idx: randomQuestion(room.question_idx)
    })
    .eq("code", roomCode)
    .eq("status", "finished");
}
