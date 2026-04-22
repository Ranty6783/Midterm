let seaweeds = [];
let bubbles = [];
let coralPoints = [];
let weekNodes = [];

const works = [
  { title: "0224", file: "https://ranty6783.github.io/0224/", desc: "魚的造型與基礎圖形排列練習。" },
  { title: "0303", file: "https://ranty6783.github.io/0303/", desc: "幾何圖形與畫面組合的基礎練習。" },
  { title: "0310", file: "https://ranty6783.github.io/0310/", desc: "加入更多動態效果與畫面變化。" },
  { title: "0317", file: "https://ranty6783.github.io/0317./", desc: "互動操作與視覺變化的延伸作品。" },
  { title: "0324", file: "https://ranty6783.github.io/0324/", desc: "結合更多場景元素的完整畫面展示。" },
  { title: "0407 現場", file: "https://ranty6783.github.io/0407-on-site/", desc: "課堂現場完成的程式設計作品。" },
  { title: "0407 課後", file: "https://ranty6783.github.io/0407-sceond/", desc: "課後再延伸與補強的作品版本。" },
  { title: "0421", file: "https://ranty6783.github.io/0421/", desc: "整合互動與視覺效果的進階作品。" }
];

let currentIndex = 0;

let rootWrap, leftWrap, rightWrap, infoWrap, frameWrap;
let titleEl, descEl, iframeEl;

function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);
  textFont("Microsoft JhengHei");
  buildLayout();
  buildSceneObjects();
  loadWork(0);
}

function draw() {
  drawWaterBackground();
  drawLight();
  drawBackSeaweeds();
  drawCoral();
  updateAndDrawBubbles();
  drawTimelineVine();
  updateAndDrawWeekNodes();
  drawFrontSeaweeds();
}

function buildLayout() {
  if (rootWrap) rootWrap.remove();

  rootWrap = createDiv("").style("position","fixed")
    .style("left","0").style("top","0")
    .style("width","100vw").style("height","100vh")
    .style("display","flex")
    .style("pointer-events","none")
    .style("z-index", "10");

  leftWrap = createDiv("").parent(rootWrap)
    .style("width","42%").style("padding","20px")
    .style("pointer-events","none");

  infoWrap = createDiv("").parent(leftWrap)
    .style("background","rgba(7,28,52,0.6)")
    .style("padding","20px")
    .style("border-radius","20px")
    .style("backdrop-filter", "blur(6px)")
    .style("pointer-events","auto")
    .style("color","white");

  createDiv("程式作品集").parent(infoWrap)
    .style("font-size","30px")
    .style("font-weight","bold")
    .style("margin-bottom","10px");

  titleEl = createDiv("").parent(infoWrap)
    .style("font-size","22px")
    .style("color","#ffe7a3");

  descEl = createDiv("").parent(infoWrap)
    .style("margin-top","10px");

  rightWrap = createDiv("").parent(rootWrap)
    .style("width","58%")
    .style("display","flex")
    .style("align-items","center")
    .style("justify-content","center");

  frameWrap = createDiv("").parent(rightWrap)
    .style("width","95%")
    .style("height","90%")
    .style("background","rgba(0,0,0,0.4)")
    .style("border-radius","20px")
    .style("padding","10px")
    .style("pointer-events","auto");

  iframeEl = createElement("iframe").parent(frameWrap)
    .style("width","100%")
    .style("height","100%")
    .style("border","none")
    .style("border-radius","15px");
    iframeEl.attribute("allow", "camera; microphone; display-capture");
}

function buildSceneObjects() {
  seaweeds = [];
  bubbles = [];
  coralPoints = [];
  weekNodes = [];

  // 初始化海草 (使用新參數)
  for (let i = 0; i < 20; i++) {
    let x = map(i, 0, 19, 28, width * 0.48);
    let h = random(120, 250);
    let sway = random(8, 18);
    seaweeds.push(new Seaweed(x, height + random(8, 40), h, sway, i % 2 === 0));
  }

  // 初始化氣泡 (使用新參數)
  for (let i = 0; i < 28; i++) {
    bubbles.push(new Bubble(random(width * 0.02, width * 0.53), random(height), random(8, 24)));
  }

  for (let i = 0; i < 50; i++) {
    coralPoints.push({
      x: random(width*0.5),
      y: random(height*0.8, height),
      h: random(20,60),
      w: random(10,20),
      lean: random(-10,10)
    });
  }

  let spacing = (height * 0.6) / (works.length - 1);
  for (let i = 0; i < works.length; i++) {
    let y = height * 0.2 + i * spacing;
    let xOffset = (i % 2 === 0) ? -30 : 30;
    weekNodes.push(new WeekNode(width * 0.18 + xOffset, y, 24, works[i], i));
  }
}

function drawWaterBackground() {
  noStroke();
  for (let y = 0; y < height; y += 2) {
    let c = lerpColor(color(10, 45, 98), color(3, 20, 55), y / height);
    fill(c);
    rect(0, y, width, 2);
  }
}

function drawLight() {
  noStroke();
  for (let i = 0; i < 5; i++) {
    let x = width * (0.02 + i * 0.09);
    fill(255, 255, 255, 12);
    quad(x, 0, x + 30, 0, x + 100 + sin(frameCount * 0.5 + i * 20) * 6, height, x + 8 + sin(frameCount * 0.5 + i * 20) * 6, height);
  }
}

function drawBackSeaweeds(){ seaweeds.forEach(s => { if(s.frontLayer) s.displayBack(); }); }
function drawFrontSeaweeds(){ seaweeds.forEach(s => { if(!s.frontLayer) s.displayFront(); }); }

function drawCoral(){
  coralPoints.forEach(p=>{
    push();
    translate(p.x,p.y);
    rotate(p.lean);
    fill(200, 80, 120, 180);
    triangle(-p.w, 0, 0, -p.h, p.w, 0);
    pop();
  });
}

function updateAndDrawBubbles(){ bubbles.forEach(b => { b.update(); b.display(); }); }

function drawTimelineVine(){
  stroke(142, 229, 178, 180);
  strokeWeight(6);
  noFill();
  beginShape();
  for(let y=height*0.2; y<height*0.8; y+=10){
    vertex(width*0.18 + sin(y*0.05 + frameCount * 0.5)*10, y);
  }
  endShape();
}

function updateAndDrawWeekNodes(){
  weekNodes.forEach(n => { n.update(); n.display(); });
}

function loadWork(i){
  currentIndex=i;
  titleEl.html(works[i].title);
  descEl.html(works[i].desc);
  iframeEl.attribute("src", works[i].file);
  weekNodes.forEach(n => n.active = false);
  weekNodes[i].active = true;
}

function mousePressed(){
  weekNodes.forEach(n => {
    if(n.isMouseOver()) loadWork(n.index);
  });
}

function windowResized(){
  resizeCanvas(windowWidth,windowHeight);
  buildLayout();
  buildSceneObjects();
  loadWork(currentIndex);
}

// ===== 修改後的類別 (Seaweed & Bubble) =====

class Seaweed {
  constructor(x, baseY, h, sway, frontLayer) {
    this.x = x;
    this.baseY = baseY;
    this.h = h;
    this.sway = sway;
    this.frontLayer = frontLayer;
    this.seed = random(1000);
    this.seg = int(random(6, 10));
  }

  displayBack() { this.drawWeed(color(44, 128, 105, 160), 4); }
  displayFront() { this.drawWeed(color(56, 196, 144, 220), 6); }

  drawWeed(col, sw) {
    push();
    noFill();
    stroke(col);
    strokeWeight(sw);
    beginShape();
    for (let i = 0; i <= this.seg; i++) {
      let t = i / this.seg;
      let y = lerp(this.baseY, this.baseY - this.h, t);
      let xOffset = sin(frameCount * 1.5 + this.seed + i * 20) * this.sway * t;
      vertex(this.x + xOffset, y);
    }
    endShape();

    // 畫小葉片
    for (let i = 2; i < this.seg; i += 2) {
      let t = i / this.seg;
      let y = lerp(this.baseY, this.baseY - this.h, t);
      let xOffset = sin(frameCount * 1.5 + this.seed + i * 20) * this.sway * t;
      strokeWeight(sw * 0.6);
      line(this.x + xOffset, y, this.x + xOffset + 12, y - 8);
    }
    pop();
  }
}

class Bubble {
  constructor(x, y, r) {
    this.x = x;
    this.y = y;
    this.r = r;
    this.speed = random(0.8, 1.6);
    this.seed = random(1000);
  }

  update() {
    this.y -= this.speed;
    this.x += sin(frameCount * 1.2 + this.seed) * 0.3; // 輕微水平晃動

    if (this.y < -30) {
      this.y = height + random(20, 100);
      this.x = random(width * 0.02, width * 0.53);
    }
  }

  display() {
    push();
    noFill();
    stroke(255, 255, 255, 150);
    strokeWeight(1.5);
    ellipse(this.x, this.y, this.r);
    // 增加高光點
    stroke(255, 255, 255, 80);
    ellipse(this.x - this.r * 0.15, this.y - this.r * 0.15, this.r * 0.3);
    pop();
  }
}

class WeekNode {
  constructor(x, y, r, data, index) {
    this.x = x; this.y = y; this.r = r;
    this.data = data; this.index = index;
    this.active = false;
    this.displayR = r;
  }

  update() {
    let targetR = this.active ? this.r * 1.3 : this.r;
    this.displayR = lerp(this.displayR, targetR, 0.1);
  }

  display() {
    push();
    noStroke();
    // 外圈光暈
    fill(255, 255, 255, 30);
    ellipse(this.x, this.y, this.displayR * 2.5);
    
    // 主圓圈
    fill(this.active ? color(255, 231, 163) : color(170, 205, 235, 180));
    ellipse(this.x, this.y, this.displayR * 1.8);

    fill(this.active ? 0 : 255);
    textAlign(CENTER, CENTER);
    textSize(14);
    textStyle(BOLD);
    text(this.data.title, this.x, this.y);
    pop();
  }

  isMouseOver() {
    return dist(mouseX, mouseY, this.x, this.y) < this.r * 1.5;
  }
}