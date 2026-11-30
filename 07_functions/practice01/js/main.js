// 07_関数の定義と活用
console.log('practice01 ready');

// 1. 関数の定義（この時点ではまだ画面には何も出ない）
function showWelcome() {
    console.log('いらっしゃいませ。');
    console.log('本日のセール品をご覧ください。');
}

// 2. 関数の呼び出し（ここで初めて { } の中が実行される）
showWelcome();

// 何度でも呼び出すことができる
showWelcome();

// 1. アロー関数の定義
const printLog = () => {
    console.log('--- システムチェック開始 ---');
    console.log('異常はありませんでした。');
};

// 2. 関数の呼び出し（2回実行）
printLog();
printLog();

const cartDisplay = document.getElementById('cart-display');
const addCartBtn = document.getElementById('add-cart-btn');
const clearCartBtn = document.getElementById('clear-cart-btn');

// カート内の商品点数
let itemCount = 0;

// カートを空（初期状態）に戻す共通関数を定義
const clearCart = () => {
    itemCount = 0;
    cartDisplay.textContent = 'カートに商品はありません（0点）';
    cartDisplay.classList.remove('has-item');
};

// 1. ページを開いた最初のタイミングで実行
clearCart();

// 2. 「商品をカートに入れる」ボタンが押されたとき
addCartBtn.addEventListener('click', () => {
    itemCount++;
    cartDisplay.textContent = `現在カートに ${itemCount}点 の商品が入っています`;
    cartDisplay.classList.add('has-item');
});

// 3. 「カートを空にする」ボタンが押されたとき（共通関数を呼び出す）
clearCartBtn.addEventListener('click', () => {
    clearCart();
});

const orderDrink = (drink, size = 'M') => {
    console.log(`注文：${drink}（${size}サイズ）`);
};

/*
【コンソールの出力結果】
いらっしゃいませ。
本日のセール品をご覧ください。
いらっしゃいませ。
本日のセール品をご覧ください。
*/
