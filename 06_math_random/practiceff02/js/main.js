// practice02
console.log('practice02 ready!');

// 出目を保存する変数（最初は6以外の適当な数字にしておく）
let dice = 0;

// 出目が6ではない間、ずっと繰り返す
while (dice !== 6) {
    // 1〜6のランダムな目を生成
    dice = Math.floor(Math.random() * 6) + 1;
    console.log(`出た目: ${dice}`);
}

console.log('6が出たので終了しました');

const drawUntilBtn = document.getElementById('draw-until-btn');
const drawLog = document.getElementById('draw-log');

const omikujiItems = ['大吉', '中吉', '小吉', '吉', '凶'];

drawUntilBtn.addEventListener('click', () => {
    let count = 0;
    let resultIndex = -1; // 最初はどの運勢でもない状態にしておく
    let logHtml = '';

    //. 出た運勢が 0 (大吉) ではない間、ずっと繰り返す
    while (resultIndex !== 0) {
        count++;
        // 0~4 のランダムな番号を引く
        resultIndex = Math.floor(Math.random() * omikujiItems.length);

        logHtml += `${count}回目：${omikujiItems[resultIndex]}<br>`;
    }

    logHtml += `<strong>見事、${count}回目で大吉が出ました。</strong>`;
    drawLog.innerHTML = logHtml;
});
