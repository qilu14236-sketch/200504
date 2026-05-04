let video;
let facemesh;
let predictions = [];

function setup() {
  // 建立全螢幕畫布
  createCanvas(windowWidth, windowHeight);
  
  // 啟用攝影機擷取影像
  video = createCapture(VIDEO);
  
  // 隱藏原始的 HTML 影片元素，我們只要把影像畫在 Canvas 上即可
  video.hide(); 
  
  // 初始化 ml5.js 的 Facemesh 模型
  facemesh = ml5.facemesh(video, () => {
    console.log('Facemesh model ready!');
  });
  facemesh.on('predict', results => {
    predictions = results;
  });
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
  
  // 5. 繪製臉部辨識指定的特徵點連線 (嘴唇輪廓)
  if (predictions.length > 0 && video.width > 0) {
    // 支援擷取資料的結構（相容不同版本的 ml5）
    let keypoints = predictions[0].scaledMesh || predictions[0].keypoints;
    let targetIndices = [409, 270, 269, 267, 0, 37, 39, 40, 185, 61, 146, 91, 181, 84, 17, 314, 405, 321, 375, 291];
    
    stroke(255, 0, 0); // 設定線條為紅色
    strokeWeight(5);  // 設定線條粗細為 5
    
    // 利用 line 指令將點串接起來
    for (let i = 0; i < targetIndices.length; i++) {
      let currIdx = targetIndices[i];
      let nextIdx = targetIndices[(i + 1) % targetIndices.length]; // 使用餘數計算，讓最後一個點能自動連回第一個點
      
      let ptA = keypoints[currIdx];
      let ptB = keypoints[nextIdx];
      
      if (ptA && ptB) {
        let ax = ptA.x !== undefined ? ptA.x : ptA[0];
        let ay = ptA.y !== undefined ? ptA.y : ptA[1];
        let bx = ptB.x !== undefined ? ptB.x : ptB[0];
        let by = ptB.y !== undefined ? ptB.y : ptB[1];
        
        // 將預測的座標映射(map)到目前畫布置中且 50% 縮放的比例上
        let x1 = map(ax, 0, video.width, -vWidth / 2, vWidth / 2);
        let y1 = map(ay, 0, video.height, -vHeight / 2, vHeight / 2);
        let x2 = map(bx, 0, video.width, -vWidth / 2, vWidth / 2);
        let y2 = map(by, 0, video.height, -vHeight / 2, vHeight / 2);
        
        line(x1, y1, x2, y2);
      }
    }
    
    // 新增：繪製指定的第二組特徵點連線 (嘴唇內側輪廓)
    let targetIndices2 = [76, 77, 90, 180, 85, 16, 315, 404, 320, 307, 306, 408, 304, 303, 302, 11, 72, 73, 74, 184];
    
    stroke(255, 0, 0); // 設定線條為紅色
    strokeWeight(1);  // 設定線條粗細為 1
    
    // 利用 line 指令將點串接起來
    for (let i = 0; i < targetIndices2.length; i++) {
      let currIdx = targetIndices2[i];
      let nextIdx = targetIndices2[(i + 1) % targetIndices2.length]; // 使用餘數計算，讓最後一個點能自動連回第一個點
      
      let ptA = keypoints[currIdx];
      let ptB = keypoints[nextIdx];
      
      if (ptA && ptB) {
        let ax = ptA.x !== undefined ? ptA.x : ptA[0];
        let ay = ptA.y !== undefined ? ptA.y : ptA[1];
        let bx = ptB.x !== undefined ? ptB.x : ptB[0];
        let by = ptB.y !== undefined ? ptB.y : ptB[1];
        
        // 將預測的座標映射(map)到目前畫布置中且 50% 縮放的比例上
        let x1 = map(ax, 0, video.width, -vWidth / 2, vWidth / 2);
        let y1 = map(ay, 0, video.height, -vHeight / 2, vHeight / 2);
        let x2 = map(bx, 0, video.width, -vWidth / 2, vWidth / 2);
        let y2 = map(by, 0, video.height, -vHeight / 2, vHeight / 2);
        
        line(x1, y1, x2, y2);
      }
    }
  }
  
  pop();
}

// 當使用者改變瀏覽器視窗大小時，自動重設畫布大小以保持全螢幕
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
