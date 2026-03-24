// 占卜資料庫（方便後續擴充與修改）
const fortuneData = [
    {
        name: "🌟 宇宙大吉 ✨",
        work: "事業如日中天，將有升職加薪或絕佳提案的機會！",
        study: "過目不忘，考神附體，學習進入心流狀態。",
        love: "桃花朵朵開，命中注定的人可能就在轉角處。",
        money: "財星高照，投資回報驚人，偏財運爆表。",
        conclusion: "今天是你的超級幸運日，大膽去做任何想做的事吧！"
    },
    {
        name: "☀️ 晴空中吉",
        work: "工作進展順利，與同事溝通良好，能在會議中大放異彩。",
        study: "理解力上升，解決了長期困擾的難題。",
        love: "感情穩定升溫，適合安排一場浪漫的小約會。",
        money: "收支平衡且有小額意外之財進帳。",
        conclusion: "運勢相當不錯，保持微笑能帶來更多好運！"
    },
    {
        name: "🍀 微風小吉",
        work: "雖然有些忙碌，但都能按部就班順利完成。",
        study: "穩紮穩打是今天的關鍵，適合複習舊知識。",
        love: "單身者有機會認識新朋友；有伴者享受平靜的日常。",
        money: "適合好好理財的一天，不要衝動消費。",
        conclusion: "平凡就是一種幸福，享受微小快樂的一天。"
    },
    {
        name: "⚖️ 平穩之局",
        work: "無風無浪，適合處理文書或是規律性的雜務。",
        study: "表現中規中矩，不用給自己太大的壓力。",
        love: "平淡如水，多一點包容能讓關係更長久。",
        money: "沒有特別的突破，但也請守住錢包。",
        conclusion: "放慢腳步，今天適合自我沉澱與休息。"
    },
    {
        name: "🌧️ 迷霧末吉",
        work: "計畫可能會有小變動，需保持彈性與耐心。",
        study: "容易分心，建議把手機收起來再開始讀書。",
        love: "可能會有些小誤會，主動溝通是化解關鍵。",
        money: "當心粗心大意導致的財物損失（如掉錢包）。",
        conclusion: "撥開雲霧見青天，耐心等待好轉的時機。"
    },
    {
        name: "⚠️ 逆風微凶",
        work: "容易遭遇職場小人或推鍋事件，做好自我保護。",
        study: "進度落後，別再熬夜了，大腦需要休息才能運作。",
        love: "情緒容易波動，別把脾氣發洩到另一半身上。",
        money: "破財危機，網購結帳前請三思而後行。",
        conclusion: "深呼吸，運勢低谷正是自我反省的好時機。"
    },
    {
        name: "🌪️ 混沌大凶",
        work: "諸事不順，備份好所有重要檔案，低調行事。",
        study: "腦袋大當機，今天不適合做重大決定或考試。",
        love: "危機四伏，避免在今天討論嚴肅的感情話題。",
        money: "有漏財危機，不宜投資或借錢給別人。",
        conclusion: "別怕！觸底就會反彈，今天早點睡覺保平安。"
    },
    {
        name: "🦄 奇蹟降臨",
        work: "原本停滯的企劃突然有了爆炸性的突破！",
        study: "靈感湧現，創意爆發，適合進行藝術或寫作。",
        love: "突然的浪漫驚喜，或是偶像劇般的巧遇。",
        money: "可能會有意想不到的獎金或中獎機會。",
        conclusion: "做夢都想不到的好事即將發生，準備接招吧！"
    },
    {
        name: "🎭 命運之輪 (變動)",
        work: "面臨轉折點，可能是轉職或接下全新任務的契機。",
        study: "適合轉換學習方式，或是嘗試一個看似無關的新領域。",
        love: "感情狀態可能發生變化，迎接新的階段。",
        money: "財務狀況起伏大，高風險伴隨高報酬（但還是要小心）。",
        conclusion: "唯一不變的就是改變，擁抱變動會帶來新成長。"
    },
    {
        name: "🌙 隱士之光",
        work: "遠離辦公室政治，獨立作業能有最好的效率。",
        study: "適合獨自報名線上課程或去圖書館自習。",
        love: "今天你更需要愛自己，給自己一個獨處的 ME TIME。",
        money: "適合投資自己，買本好書或學習新技能。",
        conclusion: "向內探求，你會找到比外界運勢更真實的答案。"
    }
];

// DOM 元素選取
const drawBtn = document.getElementById('draw-btn');
const resetBtn = document.getElementById('reset-btn');
const drawSection = document.getElementById('draw-section');
const resultSection = document.getElementById('result-section');
const crystalBall = document.querySelector('.crystal-ball');

// 結果 DOM 選取
const resultTitle = document.getElementById('result-title');
const resultWork = document.getElementById('result-work');
const resultStudy = document.getElementById('result-study');
const resultLove = document.getElementById('result-love');
const resultMoney = document.getElementById('result-money');
const resultConclusion = document.getElementById('result-conclusion');

// 點擊抽卡按鈕
drawBtn.addEventListener('click', () => {
    // 增加占卜運作的視覺效果 (水晶球震動與按鈕無效化)
    crystalBall.classList.add('shake-anim');
    drawBtn.disabled = true;
    drawBtn.innerText = "感應宇宙能量中...";

    // 模擬 1.5 秒的延遲，增加儀式感
    setTimeout(() => {
        // 恢復動畫狀態
        crystalBall.classList.remove('shake-anim');
        drawBtn.disabled = false;
        drawBtn.innerText = "抽取命運卡牌";

        // 隨機抽選結果
        const randomIndex = Math.floor(Math.random() * fortuneData.length);
        const fortune = fortuneData[randomIndex];

        // 渲染資料至 DOM
        resultTitle.innerText = fortune.name;
        resultWork.innerText = fortune.work;
        resultStudy.innerText = fortune.study;
        resultLove.innerText = fortune.love;
        resultMoney.innerText = fortune.money;
        resultConclusion.innerText = fortune.conclusion;

        // 頁面切換
        drawSection.classList.remove('active');
        drawSection.classList.add('hidden');
        resultSection.classList.remove('hidden');
        resultSection.classList.add('active');

        // 捲動到頂部 (在手機版有助於閱讀)
        window.scrollTo(0, 0);
    }, 1500);
});

// 重新占卜
resetBtn.addEventListener('click', () => {
    // 頁面切換回首頁
    resultSection.classList.remove('active');
    resultSection.classList.add('hidden');
    drawSection.classList.remove('hidden');
    drawSection.classList.add('active');
});
