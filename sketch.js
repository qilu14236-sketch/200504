let video;

function setup() {
  // 建立全螢幕畫布
  createCanvas(windowWidth, windowHeight);
  
  // 啟用攝影機擷取影像
  video = createCapture(VIDEO);
  
  // 隱藏原始的 HTML 影片元素，我們只要把影像畫在 Canvas 上即可
  video.hide(); 
}

function draw() {
  // 設定畫布背景顏色為 #e7c6ff
  background('#e7c6ff');
  
  // 計算出全螢幕寬高的 50%
  let vWidth = width * 0.5;
  let vHeight = height * 0.5;
  
  // 使用 push() 和 pop() 來確保座標變形（翻轉）只套用在攝影機影像上
  push();
  
  // 1. 將畫布的原點 (0, 0) 移動到視窗的正中間
  translate(width / 2, height / 2);
  
  // 2. 透過將 X 軸縮放 -1 倍，達到「左右顛倒 (鏡像)」的效果
  scale(-1, 1);
  
  // 3. 設定圖片的繪製模式為置中對齊
  imageMode(CENTER);
  
  // 4. 將攝影機影像畫出來 (因為已經移動原點，座標設為 0, 0 即可)
  image(video, 0, 0, vWidth, vHeight);
  
  pop();
}

// 當使用者改變瀏覽器視窗大小時，自動重設畫布大小以保持全螢幕
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
