const firebaseConfig = {
  apiKey: "AIzaSyAfGFcs04LdBsfneYTK1r4aeblgjZgkyC4",
  authDomain: "flappy-santa-tree.firebaseapp.com",
  databaseURL: "https://flappy-santa-tree-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "flappy-santa-tree",
  storageBucket: "flappy-santa-tree.firebasestorage.app",
  messagingSenderId: "335556460158",
  appId: "1:335556460158:web:32ccda4b978a5cd7b9222f"
};

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");

const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("hangButton");
const cancelButton = document.getElementById("cancelButton");

const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");

const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");

let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;

function showGift(gift) {
    const image = document.createElement("img");
    image.src = gift.picture;
    image.className = "gift";
    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";

    image.addEventListener("click", function () {
        readGift.src = gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = "from " + gift.name;
        readBox.showModal();
    });

    tree.appendChild(image);

    giftCount = giftCount + 1;
    count.textContent = "gifts: " + giftCount;
}

notebook.on("child_added", function (snapshot) {
    showGift(snapshot.val());
});

hangButton.addEventListener("click", function () {
    placing = true;
    tree.classList.add("placing");
    hint.hidden = false;
    hangButton.hidden = true;
    cancelButton.hidden = false;
});

function stopPlacing() {
    placing = false;
    tree.classList.remove("placing");
    hint.hidden = true;
    hangButton.hidden = false;
    cancelButton.hidden = true;
}

cancelButton.addEventListener("click", stopPlacing);

tree.addEventListener("click", function (event) {
    if (!placing) return;

    const box = tree.getBoundingClientRect();
    tapX = Math.round((event.clientX - box.left) / box.width * 100);
    tapY = Math.round((event.clientY - box.top) / box.height * 100);

    stopPlacing();
    writeBox.showModal();
});

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const picture = form.querySelector("input[name='gift']:checked").value;

    notebook.push({
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        picture: picture,
        x: tapX,
        y: tapY
    });

    messageInput.value = "";
    writeBox.close();
});

formCancel.addEventListener("click", function () {
    writeBox.close();
});

closeButton.addEventListener("click", function () {
    readBox.close();
});

// --- Płynny śnieg (HTML Canvas) z Dnia 5 ---
const snowCanvas = document.getElementById("snowCanvas");
const ctx = snowCanvas.getContext("2d");

let snowW = (snowCanvas.width = window.innerWidth);
let snowH = (snowCanvas.height = window.innerHeight);

window.addEventListener("resize", function () {
    snowW = snowCanvas.width = window.innerWidth;
    snowH = snowCanvas.height = window.innerHeight;
});

const flakes = [];
const flakeCount = 65;

for (let i = 0; i < flakeCount; i++) {
    flakes.push({
        x: Math.random() * snowW,
        y: Math.random() * snowH,
        r: Math.random() * 2.5 + 1,
        speed: Math.random() * 1.2 + 0.6,
        drift: Math.random() * 2
    });
}

function renderSnow() {
    ctx.clearRect(0, 0, snowW, snowH);
    ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
    ctx.beginPath();

    for (let i = 0; i < flakeCount; i++) {
        const f = flakes[i];
        ctx.moveTo(f.x, f.y);
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2, true);
    }
    ctx.fill();

    for (let i = 0; i < flakeCount; i++) {
        const f = flakes[i];
        f.y += f.speed;
        f.x += Math.sin(f.y / 25 + f.drift) * 0.4;

        if (f.y > snowH) {
            f.y = -5;
            f.x = Math.random() * snowW;
        }
    }

    requestAnimationFrame(renderSnow);
}

renderSnow();