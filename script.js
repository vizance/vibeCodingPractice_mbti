const questions = [
    { text: "我喜歡在聚會中認識新朋友", dimension: "EI", direction: 1 },
    { text: "我更喜歡獨處或與少數親密朋友相處", dimension: "EI", direction: -1 },
    { text: "我注重實際的細節和事實", dimension: "SN", direction: -1 },
    { text: "我喜歡思考抽象的概念和未來的可能性", dimension: "SN", direction: 1 },
    { text: "做決定時，我更依賴邏輯分析", dimension: "TF", direction: -1 },
    { text: "做決定時，我更考慮他人的感受", dimension: "TF", direction: 1 },
    { text: "我喜歡有計劃和組織的生活", dimension: "JP", direction: -1 },
    { text: "我喜歡保持靈活和開放的態度", dimension: "JP", direction: 1 },
    { text: "在團隊中我經常主動發言", dimension: "EI", direction: 1 },
    { text: "我需要時間獨處來充電", dimension: "EI", direction: -1 },
    { text: "我相信經驗和傳統的價值", dimension: "SN", direction: -1 },
    { text: "我喜歡創新和嘗試新方法", dimension: "SN", direction: 1 },
    { text: "我認為公平比和諧更重要", dimension: "TF", direction: -1 },
    { text: "我傾向於避免衝突，維持和諧", dimension: "TF", direction: 1 },
    { text: "我喜歡提前做好準備和規劃", dimension: "JP", direction: -1 },
    { text: "我通常在最後一刻才開始行動", dimension: "JP", direction: 1 },
    { text: "我喜歡成為眾人關注的焦點", dimension: "EI", direction: 1 },
    { text: "我更喜歡觀察而不是參與", dimension: "EI", direction: -1 },
    { text: "我喜歡按部就班地完成任務", dimension: "SN", direction: -1 },
    { text: "我喜歡同時進行多個項目", dimension: "SN", direction: 1 }
];

const mbtiDescriptions = {
    "INTJ": "建築師 - 富有想像力和戰略性的思想家，一切皆在計劃之中。",
    "INTP": "邏輯學家 - 具有創新精神的發明家，對知識有著止不住的渴望。",
    "ENTJ": "指揮官 - 大膽、富有想像力且意志強大的領導者，總能找到或創造解決方法。",
    "ENTP": "辯論家 - 聰明好奇的思想者，無法抗拒智力上的挑戰。",
    "INFJ": "提倡者 - 安靜而神秘，同時鼓舞人心且不知疲倦的理想主義者。",
    "INFP": "調停者 - 詩意、善良的利他主義者，總是熱情地為正當理由而努力。",
    "ENFJ": "主人公 - 魅力四射且鼓舞人心的領導者，有能力使聽眾著迷。",
    "ENFP": "競選者 - 熱情、有創造力且樂觀的自由精神，總能找到理由微笑。",
    "ISTJ": "物流師 - 實際且注重事實的個人，可靠性不容懷疑。",
    "ISFJ": "守衛者 - 非常專注而溫暖的守護者，時刻準備著保護愛著的人們。",
    "ESTJ": "總經理 - 出色的管理者，在管理事務或人員方面無與倫比。",
    "ESFJ": "執政官 - 極有同情心、受歡迎且熱心的人，總是樂於助人。",
    "ISTP": "鑑賞家 - 大膽而實際的實驗者，擅長使用各種工具。",
    "ISFP": "探險家 - 靈活有魅力的藝術家，時刻準備著探索和體驗新事物。",
    "ESTP": "企業家 - 聰明、精力充沛且善於感知的人，真正享受生活在邊緣的感覺。",
    "ESFP": "表演者 - 自發性、精力充沛而熱情的表演者，周圍絕不會無聊。"
};

let currentQuestion = 0;
let scores = {
    EI: 0,
    SN: 0,
    TF: 0,
    JP: 0
};

function startTest() {
    document.getElementById('welcome-screen').classList.remove('active');
    document.getElementById('test-screen').classList.add('active');
    showQuestion();
}

function showQuestion() {
    const question = questions[currentQuestion];
    document.getElementById('question-text').textContent = question.text;
    document.getElementById('current-question').textContent = currentQuestion + 1;
    document.getElementById('total-questions').textContent = questions.length;

    const progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progress').style.width = progress + '%';
}

function selectAnswer(value) {
    const question = questions[currentQuestion];
    const score = (value - 3) * question.direction;
    scores[question.dimension] += score;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    document.getElementById('test-screen').classList.remove('active');
    document.getElementById('result-screen').classList.add('active');

    const e_i = scores.EI > 0 ? 'E' : 'I';
    const s_n = scores.SN > 0 ? 'N' : 'S';
    const t_f = scores.TF > 0 ? 'F' : 'T';
    const j_p = scores.JP > 0 ? 'P' : 'J';

    const mbtiType = e_i + s_n + t_f + j_p;

    document.getElementById('mbti-type').textContent = mbtiType;
    document.getElementById('type-description').textContent = mbtiDescriptions[mbtiType];

    const eiPercent = Math.abs(scores.EI) / (questions.filter(q => q.dimension === 'EI').length * 2) * 100;
    const snPercent = Math.abs(scores.SN) / (questions.filter(q => q.dimension === 'SN').length * 2) * 100;
    const tfPercent = Math.abs(scores.TF) / (questions.filter(q => q.dimension === 'TF').length * 2) * 100;
    const jpPercent = Math.abs(scores.JP) / (questions.filter(q => q.dimension === 'JP').length * 2) * 100;

    const eiBar = scores.EI > 0 ? eiPercent : 100 - eiPercent;
    const snBar = scores.SN > 0 ? snPercent : 100 - snPercent;
    const tfBar = scores.TF > 0 ? tfPercent : 100 - tfPercent;
    const jpBar = scores.JP > 0 ? jpPercent : 100 - jpPercent;

    document.getElementById('ei-bar').style.width = eiBar + '%';
    document.getElementById('sn-bar').style.width = snBar + '%';
    document.getElementById('tf-bar').style.width = tfBar + '%';
    document.getElementById('jp-bar').style.width = jpBar + '%';

    document.getElementById('ei-text').textContent =
        scores.EI > 0 ? `你傾向於外向 (${eiPercent.toFixed(0)}%)` : `你傾向於內向 (${eiPercent.toFixed(0)}%)`;
    document.getElementById('sn-text').textContent =
        scores.SN > 0 ? `你傾向於直覺 (${snPercent.toFixed(0)}%)` : `你傾向於實感 (${snPercent.toFixed(0)}%)`;
    document.getElementById('tf-text').textContent =
        scores.TF > 0 ? `你傾向於情感 (${tfPercent.toFixed(0)}%)` : `你傾向於思考 (${tfPercent.toFixed(0)}%)`;
    document.getElementById('jp-text').textContent =
        scores.JP > 0 ? `你傾向於感知 (${jpPercent.toFixed(0)}%)` : `你傾向於判斷 (${jpPercent.toFixed(0)}%)`;
}

function restartTest() {
    currentQuestion = 0;
    scores = {
        EI: 0,
        SN: 0,
        TF: 0,
        JP: 0
    };

    document.getElementById('result-screen').classList.remove('active');
    document.getElementById('welcome-screen').classList.add('active');
}
