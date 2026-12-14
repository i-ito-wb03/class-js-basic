// ① 先程の「コピーボタン」を連打対策付きに修正した例（setTimeout）
const copyBtn = document.getElementById('copy-btn');
let copyTimerId = null;

// 09_タイマー処理と非同期アニメーション
console.log('practice01 ready');

copyBtn.addEventListener('click', () => {
    // すでに動いているタイマーがあればキャンセルしてリセット
    if (copyTimerId !== null) {
        clearTimeout(copyTimerId);
    }

    copyBtn.textContent = 'コピーしました';
    copyBtn.classList.add('is-copied');

    // 新しく2秒後のタイマーをセットし、IDを保存する
    copyTimerId = setTimeout(() => {
        copyBtn.textContent = 'URLをコピー';
        copyBtn.classList.remove('is-copied');
        copyTimerId = null; // 終了したら null に戻す
    }, 2000);
});

// ② 先程の「1秒カウンター」を二重起動しないように修正した例（setInterval）
const counterDisplay = document.getElementById('counter-display');
const counterStartBtn = document.getElementById('counter-start-btn');
let count = 0;
let counterTimerId = null;

counterStartBtn.addEventListener('click', () => {
    // すでにタイマーが動いているなら何もしない（二重起動防止）
    if (counterTimerId !== null) {
        return;
    }

    counterTimerId = setInterval(() => {
        count++;
        counterDisplay.textContent = `現在のカウント：${count}`;
    }, 1000);
});
