# 🎄 Decorate Flappy Santa's Tree!

An interactive Christmas tree web application created for **Hack Club Advent Calendar (Day 7)**. Inspired by `colormytree.me`, friends and visitors can hang festive pixel-art presents on Flappy Santa's tree, leave holiday wishes, and read messages left by others in real-time!

Part of the ongoing **Flappy Santa** holiday project series.

<img width="1871" height="951" alt="image" src="https://github.com/user-attachments/assets/1a90f0f0-c4ef-4034-8559-dd2b93149ce7" />


## 🎮 Live Demo & Game
- 🌐 **Live Tree Website:** [https://maslohaslo1234-spec.github.io/flappy-santa-tree/](https://maslohaslo1234-spec.github.io/flappy-santa-tree/)
- 🕹️ **Play Flappy Santa on itch.io:** [https://maslohaslo.itch.io/flappy-santa](https://maslohaslo.itch.io/flappy-santa)

---

##  Features
- **Real-Time Multiplayer Tree:** Powered by Firebase Realtime Database. Any gift placed on the tree immediately appears for all visitors across devices without refreshing.
- **Custom Pixel Art:** 100% original pixel-art assets drawn from scratch in Piskel (custom Christmas tree and 3 holiday gifts).
- **Smooth Canvas Snowfall:** Background falling snow animated on an HTML5 `<canvas>` element (brought over from Day 5 "Flappy Santa Desk").
- **Interactive Modals:** Native HTML5 `<dialog>` elements for choosing an ornament, inputting name/message, and reading others' greetings with tap detection.
- **Accurate Placement:** Relative tap coordinates calculated in percentages, ensuring gifts stay precisely on the correct branch across both desktop and mobile screens.

---

## 🛠️ Built With
- **HTML5:** Semantic structure, `<canvas>`, and `<dialog>` pop-ups
- **CSS3:** Responsive layout, pixelated image rendering, festive night theme
- **JavaScript (Vanilla ES6):** Coordinate math, DOM manipulation, live event listeners
- **Firebase Realtime Database:** Cloud storage and synchronization with validation rules
- **Piskel:** Hand-drawn pixel art

---

##  How to Use
1. Click **"leave me a gift!"** below the tree.
2. Tap on any spot on the Christmas tree where you'd like your ornament to hang.
3. Pick your favorite gift style, enter your name and a festive message.
4. Hit **"hang gift on tree :D"** — your gift will immediately appear for everyone!
5. Tap any ornament on the tree to open and read what others wrote.
<img width="399" height="585" alt="image" src="https://github.com/user-attachments/assets/869728f6-da42-4397-9a5d-2bb1ffaf59db" />

