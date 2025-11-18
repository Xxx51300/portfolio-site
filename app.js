const results = ["大吉", "中吉", "小吉", "吉", "凶"];

document.getElementById("btn").addEventListener("click", () => {
    const r = Math.floor(Math.random() * results.length);
    document.getElementById("result").textContent = results[r];
});