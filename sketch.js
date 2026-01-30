// ============================
// MODEL TEACHABLE MACHINE (của bạn)
// ============================
const TM_MODEL_URL = "https://teachablemachine.withgoogle.com/models/uaent8aRr/";

// Ngưỡng dùng nội bộ để cảnh báo kết quả có thể chưa rõ (KHÔNG hiển thị phần trăm)
const CONFIDENCE_THRESHOLD = 0.60;

// ============================
// HƯỚNG DẪN XỬ LÝ THEO TỪNG BỆNH
// LƯU Ý: label phải khớp 100% với Teachable Machine
// ============================
const TREATMENT_GUIDE = {
  "Cây khỏe mạnh": {
    text:
      "Không phát hiện dấu hiệu bệnh.\n" +
      "Khuyến nghị chăm sóc:\n" +
      "1) Bón phân cân đối, không lạm dụng đạm.\n" +
      "2) Tỉa cành định kỳ để vườn thông thoáng.\n" +
      "3) Theo dõi thường xuyên để phát hiện sớm sâu bệnh."
  },

  "Bệnh đốm nâu": {
    text:
      "Triệu chứng gây hại: Bệnh chủ yếu hại lá già, cành và quả. Trên lá, vết bệnh bắt đầu từ mép lá, có màu nâu, không có hình dáng nhất định hoặc hình bán nguyệt.\n\n" +
      "Biện pháp canh tác:\n" +
      "1) Dọn sạch lá khô rụng ở vườn chè để làm giảm nguồn bệnh năm sau.\n" +
      "2) Bón đủ phân, làm sạch cỏ, chống hạn tốt.\n" +
      "3) Khi đốn chè vùi lá (ép xanh) để tiêu diệt nguồn bệnh."
  },

  "Bệnh phồng lá": {
    text:
      "Triệu chứng gây hại: Vết bệnh phần lớn ở mép lá, trên lá xuất hiện những chấm nhỏ hình giọt dầu màu vàng nhạt, sau đó vết bệnh lớn dần. Phía dưới vết bệnh (mặt dưới lá) phồng lên và mặt trên lõm xuống, có giới hạn rõ rệt với phần lá khỏe. Cành bị hại sẽ bị chết.\n\n" +
      "Biện pháp canh tác:\n" +
      "1) Vệ sinh, không đốn tỉa quá sớm.\n" +
      "2) Bệnh xuất hiện tỉa các lá và búp chè bị bệnh.\n" +
      "3) Tiêu hủy tàn dư cây bệnh.\n" +
      "4) Sử dụng thuốc BVTV: Có thể sử dụng một trong các loại thuốc như:\n" +
      "Imibenconazole, Ningnanmycin, Cucuminoid + Gingerol, Kasugamycin + Polyoxin."
  },

  "Bệnh dán cao": {
    text:
      "Triệu chứng gây hại: Ban đầu là một vết dán nhỏ màu trắng, mịn bám chặt vào cành hoặc thân cây, lá cây. Sau chuyển thành màu nâu vàng đến màu đỏ nâu bao bọc lấy thân cành như miếng dán cao.\n\n" +
      "Biện pháp phòng trừ:\n" +
      "1) Chọn giống khỏe, sạch sâu bệnh.\n" +
      "2) Thường xuyên vệ sinh đồng ruộng.\n" +
      "3) Hái chè áp dụng biện pháp hái kỹ. Bón phân cân đối hợp lý."
  },

  "Bệnh thối búp": {
    text:
      "Triệu chứng gây hại: Bệnh xuất hiện ở lá non, cuống lá và cành non. Vết bệnh lúc đầu bằng đầu kim có màu đen, sau đó lan dần ra hết cả búp và cành chè. Thời tiết nóng ẩm lá dễ bị rụng.\n\n" +
      "Biện pháp canh tác:\n" +
      "1) Bón phân cân đối, tăng cường bón phân kali.\n" +
      "2) Vệ sinh đồng ruộng, thu gom đốt tàn dư cây bệnh, lá già rụng trong nương chè.\n" +
      "3) Nếu lan nhanh, liên hệ cán bộ kỹ thuật để được hướng dẫn xử lý.\n" +
      "4) Có thể sử dụng một trong các loại thuốc như: Trichoderma viride, Citrusoil, Chitosan, Eugenol, tổ hợp dầu thực vật. Phun ngay khi bệnh chớm xuất hiện, lưu ý thời gian cách ly trước lứa hái."
  },

  "Bệnh đốm xám": {
    text:
      "Triệu chứng gây hại: Vết bệnh trên lá có màu nâu sẫm, lúc đầu chỉ có chấm nhỏ màu đen sau đó lan ra khắp lá. Bệnh thường bắt đầu từ mép lá và làm cho lá rụng.\n\n" +
      "Biện pháp phòng trừ:\n" +
      "1) Chăm sóc cho cây chè sinh trưởng, phát triển tốt.\n" +
      "2) Vệ sinh vườn chè, diệt cỏ dại, ép xanh ngay sau đốn.\n" +
      "3) Bệnh mới xuất hiện có thể thu gom lá bệnh xử lý triệt để, đốn chè tập trung trong thời gian ngắn.\n" +
      "4) Có thể sử dụng các thuốc như: Cucuminoid + Gingerol, Oligosaccharins, Trichoderma viride để phòng trừ."
  },

  "Bệnh thối rễ": {
    text:
      "Triệu chứng gây hại: Phần rễ dưới đất bị mục nát, phần ngoài rễ có lớp tơ trắng mịn, giữa vỏ và rễ cây có sợi nấm màu nâu xám, hơi đen.\n\n" +
      "Biện pháp phòng trừ:\n" +
      "1) Tăng cường bón phân chuồng hoai mục kết hợp chế phẩm Trichoderma.\n" +
      "2) Cây bị hại nhẹ có thể xử lý bằng Chitosan.\n" +
      "3) Cây bị nặng nhổ bỏ tiêu hủy, xử lý đất bằng vôi bột trước khi trồng lại."
  },

  "Bệnh nấm tóc": {
    text:
      "Triệu chứng gây hại: Nấm dạng sợi mảnh như tóc trên cành hoặc bề mặt lá, có thể kèm mốc đen.\n" +
      "Điều kiện thuận lợi: Vườn rậm, ẩm cao, thiếu nắng, thông thoáng kém.\n\n" +
      "Biện pháp phòng trừ:\n" +
      "1) Tỉa cành tạo thông thoáng, giảm ẩm trong tán.\n" +
      "2) Vệ sinh vườn, loại bỏ lá cành bị nặng và tiêu hủy.\n" +
      "3) Hạn chế tưới phun lên tán vào chiều tối.\n" +
      "4) Có thể phun thuốc gốc đồng hoặc Antracol 70WP theo hướng dẫn sử dụng."
  }
};

// ============================
// BIẾN TOÀN CỤC
// ============================
let classifier = null;
let video = null;
let canvas = null;

let statusEl, labelEl, hintEl;
let btnStart, btnStop, btnRetry;

let isModelReady = false;
let isCameraRunning = false;
let isClassifying = false;

// ============================
// p5.js
// ============================
function setup() {
  canvas = createCanvas(360, 270);
  canvas.parent("canvas-holder");

  statusEl = document.getElementById("statusText");
  labelEl = document.getElementById("labelText");
  hintEl = document.getElementById("hintText");

  btnStart = document.getElementById("btnStart");
  btnStop = document.getElementById("btnStop");
  btnRetry = document.getElementById("btnRetry");

  btnStart.addEventListener("click", async () => {
    setStatus("Đang bật camera sau...");
    await startRearCamera();
  });

  btnStop.addEventListener("click", () => stopCamera());

  btnRetry.addEventListener("click", async () => {
    setStatus("Đang thử lại camera sau...");
    stopCamera();
    await startRearCamera();
  });

  setStatus("Đang tải mô hình AI...");
  classifier = ml5.imageClassifier(TM_MODEL_URL + "model.json", () => {
    isModelReady = true;
    setStatus("Mô hình đã sẵn sàng. Hãy bật camera để bắt đầu.");
    maybeStartClassifyLoop();
  });

  updateResultUI("Chưa có", 0);
}

function draw() {
  background(245);

  if (isCameraRunning && video) {
    image(video, 0, 0, width, height);

    noFill();
    stroke(255, 0, 0);
    strokeWeight(2);
    rect(10, 10, width - 20, height - 20);
  } else {
    fill(90);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(14);
    text("Chưa bật camera.\nNhấn nút Bật camera sau để bắt đầu.", width / 2, height / 2);
  }
}

// ============================
// CAMERA
// ============================
async function startRearCamera() {
  if (isCameraRunning && video) {
    setStatus("Camera đang chạy.");
    maybeStartClassifyLoop();
    return;
  }

  return new Promise((resolve) => {
    const constraints = {
      video: {
        facingMode: { ideal: "environment" },
        width: { ideal: 640 },
        height: { ideal: 480 }
      },
      audio: false
    };

    video = createCapture(constraints, () => {
      isCameraRunning = true;
      video.size(width, height);
      video.hide();

      setStatus("Camera đã bật. Đang nhận diện...");
      maybeStartClassifyLoop();
      resolve();
    });

    setTimeout(() => {
      if (!isCameraRunning) {
        setStatus("Không bật được camera. Hãy kiểm tra quyền Camera của trang web trong trình duyệt.");
        resolve();
      }
    }, 1500);
  });
}

function stopCamera() {
  if (video && video.elt && video.elt.srcObject) {
    const tracks = video.elt.srcObject.getTracks();
    tracks.forEach((t) => t.stop());
  }

  if (video) {
    try { video.remove(); } catch (e) {}
  }

  video = null;
  isCameraRunning = false;
  isClassifying = false;

  setStatus("Đã tắt camera.");
  updateResultUI("Chưa có", 0);
}

// ============================
// NHẬN DIỆN
// ============================
function maybeStartClassifyLoop() {
  if (!isModelReady) return;
  if (!isCameraRunning) return;
  if (!video) return;
  if (isClassifying) return;

  isClassifying = true;
  classifyFrame();
}

function classifyFrame() {
  if (!isClassifying) return;
  if (!isModelReady || !isCameraRunning || !video) return;

  classifier.classify(video, (err, results) => {
    if (err) {
      console.error(err);
      setStatus("Lỗi nhận diện. Hãy thử lại camera.");
      isClassifying = false;
      return;
    }

    if (results && results.length > 0) {
      const top = results[0];
      const label = (top.label || "").trim();
      const confidence = (typeof top.confidence === "number") ? top.confidence : 0;

      updateResultUI(label || "Chưa có", confidence);
    }

    setTimeout(classifyFrame, 200);
  });
}

// ============================
// UI
// ============================
function setStatus(text) {
  if (statusEl) statusEl.textContent = text;
}

function updateResultUI(label, confidence) {
  if (labelEl) labelEl.textContent = label || "Chưa có";

  const guide = TREATMENT_GUIDE[label];

  if (guide) {
    let note = guide.text;

    if (confidence > 0 && confidence < CONFIDENCE_THRESHOLD) {
      note =
        "Gợi ý: Kết quả có thể chưa rõ do ánh sáng hoặc góc chụp.\n" +
        "Hãy tăng ánh sáng, giữ máy ổn định và đưa lá gần hơn, rồi thử lại.\n\n" +
        note;
    }

    if (hintEl) hintEl.textContent = note;
    setStatus("Đang nhận diện...");
  } else {
    if (label === "Chưa có") {
      if (hintEl) hintEl.textContent = "Chưa có kết quả. Hãy bật camera để bắt đầu.";
    } else {
      if (hintEl) {
        hintEl.textContent =
          "Chưa có hướng dẫn cho nhãn này.\n" +
          "Bạn kiểm tra lại tên lớp trong Teachable Machine có khớp với code hay không.";
      }
    }
  }
}
