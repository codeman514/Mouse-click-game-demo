let targetImg = document.getElementById('targetImg');//獲得點擊圖片元素
let startButton = document.getElementById('startButton');//獲得開始按鈕元素
let resetButton = document.getElementById('resetButton');//獲得重置按鈕元素
let timerText = document.getElementById('timerText');//獲得計時器文字元素
let scoreText = document.getElementById('scoreText');//獲得分數文字元素
let score = 0;//初始化分數
let time = 60;//初始化時間
let gameTimer;//聲明遊戲時間計時器
let failClickTimeout;//聲明未在限時點擊協程

function StartGame() {//開始遊戲
    startButton.style.display = 'none';//隱藏開始按鈕
    startButton.onclick = null;//取消按鈕點擊事件防誤觸
    targetImg.style.display = 'block';//顯示目標圖片
    resetButton.style.display = 'block';//顯示重新開始按鈕
    UpdateImgPosition()//更新圖片位置
    gameTimer = setInterval(UpdateTimer, 1000);//設定遊戲時間計時器每間隔執行
}
function UpdateImgPosition() {//更新圖片位置
    targetImg.style.left = 20 + Math.random() * 60 + 'vw';//隨機X座標20~80視窗寬度
    targetImg.style.bottom = Math.random() * 80 + 'vh';//隨機Y座標0~80視窗高度
    clearTimeout(failClickTimeout);//結束上一次未在限時點擊協程
    failClickTimeout = setTimeout(FailToClick,5000)//設定協程一段時間未點擊圖片則執行
}
function UpdateTimer() {//更新計時器
    time--;//時間減少
    timerText.textContent = `時間: ${time}`;//更新計時器文字
    if (time <= 0) {//如果時間結束
        targetImg.style.display = 'none';//隱藏圖片
        startButton.style.display = 'block';//顯示開始按鈕
        startButton.textContent = `遊戲結束!\n得分:${score}\n<-點擊左側按鈕重新開始`;//更新按鈕文字
        clearInterval(gameTimer);//結束遊戲時間計時器
        clearTimeout(failClickTimeout);//結束未在限時點擊協程
    }
}
function ClickTargetImg() {//點擊目標圖片
    score += 10;//分數增加
    scoreText.textContent = `得分: ${score}`;//更新分數文字
    UpdateImgPosition()//更新圖片位置
}
function FailToClick() {//未在限時點擊圖片
    score -= 10;//分數減少
    scoreText.textContent = `得分: ${score}`;//更新分數文字
    UpdateImgPosition()//更新圖片位置
}
function RefreshWebpage() {//刷新網頁
    location.reload();//刷新當前頁面
}