// ==========================================
// 1. DATA (Mock - Expanded for Catalog)
// ==========================================

const equipmentData = [
    // Beds
    { id: 1, title: "楽匠プラス (3モーション)", category: "bed", categoryName: "特殊寝台", maker: "パラマウントベッド", price: "15,000", tais: "00170-001234", icon: "fa-bed", link: "https://www.paramount.co.jp/rakusho_plus/" },
    { id: 2, title: "Q-AURA (2モーター)", category: "bed", categoryName: "特殊寝台", maker: "パラマウントベッド", price: "12,000", tais: "00170-001018", icon: "fa-bed", link: "https://www.paramount.co.jp/product/detail/index/60/Q-AURA" },
    { id: 3, title: "和夢 彩 (3モーター)", category: "bed", categoryName: "特殊寝台", maker: "シーホネンス", price: "14,500", tais: "00167-000213", icon: "fa-bed", link: "https://www.seahonence.co.jp/" },

    // Wheelchairs
    { id: 4, title: "ネクストコア・マルチ", category: "wheelchair", categoryName: "車いす", maker: "松永製作所", price: "6,500", tais: "00066-000318", icon: "fa-wheelchair", link: "https://www.matsunaga-w.co.jp/product/nextcore_multi/" },
    { id: 5, title: "マイチルト・ミニ3D", category: "wheelchair", categoryName: "車いす", maker: "松永製作所", price: "8,500", tais: "00066-000336", icon: "fa-wheelchair", link: "https://www.matsunaga-w.co.jp/" },
    { id: 6, title: "カルッタ自走型", category: "wheelchair", categoryName: "車いす", maker: "ミキ", price: "5,000", tais: "00122-000543", icon: "fa-wheelchair", link: "https://www.kurumaisu-miki.co.jp/" },

    // Walkers
    { id: 7, title: "歩行器 アルコー1型", category: "walker", categoryName: "歩行器", maker: "星光医療器製作所", price: "3,000", tais: "00125-000004", icon: "fa-person-walking-with-cane", link: "https://www.seiko-aruko.jp/" },
    { id: 8, title: "テイコブリトル", category: "walker", categoryName: "歩行器", maker: "幸和製作所", price: "3,500", tais: "00030-000146", icon: "fa-person-walking-with-cane", link: "https://tacaof.co.jp/" },
    { id: 9, title: "シンフォニーSP", category: "walker", categoryName: "歩行器", maker: "島製作所", price: "3,200", tais: "00576-000014", icon: "fa-person-walking-with-cane", link: "https://www.shima-seisakusyo.com/" },

    // Handrails
    { id: 10, title: "たちあっぷ CKA-01", category: "handrail", categoryName: "手すり", maker: "矢崎化工", price: "4,000", tais: "00055-000072", icon: "fa-hand-holding", link: "https://www.yazaki.co.jp/" },
    { id: 11, title: "ルーツ あがりかまちタイプ", category: "handrail", categoryName: "手すり", maker: "モルテン", price: "4,500", tais: "00054-000135", icon: "fa-hand-holding", link: "https://www.molten.co.jp/health/" },
    { id: 12, title: "ベストポジションバー", category: "handrail", categoryName: "手すり", maker: "DIPPERホクメイ", price: "3,800", tais: "00254-000012", icon: "fa-hand-holding", link: "https://www.dipper-hokumei.co.jp/" },

    // Slopes (New)
    { id: 13, title: "ケアスロープ CS-150", category: "slope", categoryName: "スロープ", maker: "ケアメディックス", price: "6,000", tais: "00093-000018", icon: "fa-road", link: "https://www.caremedics.co.jp/" },
    { id: 14, title: "ダンスロープライトスリム", category: "slope", categoryName: "スロープ", maker: "ダンロップホームプロダクツ", price: "6,500", tais: "00532-000013", icon: "fa-road", link: "https://dhp-med.com/" },

    // Sensors (New)
    { id: 15, title: "家族コール3A・メロディチャイム", category: "sensor", categoryName: "徘徊感知機器", maker: "テクノスジャパン", price: "8,000", tais: "00318-000143", icon: "fa-satellite-dish", link: "https://www.technosjapan.jp/" },
    { id: 16, title: "離床キャッチ", category: "sensor", categoryName: "徘徊感知機器", maker: "エクセルエンジニアリング", price: "7,500", tais: "01342-000015", icon: "fa-satellite-dish", link: "https://www.excel-eng.co.jp/" },

    // Bath (New)
    { id: 17, title: "安寿 軽量浴槽台 すべり止め", category: "bath", categoryName: "入浴補助用具", maker: "アロン化成", price: "購入対象(約12,000円)", tais: "00221-000541", icon: "fa-bath", link: "https://www.aronkasei.co.jp/anju/" },
    { id: 18, title: "シャワーチェア ユクリア", category: "bath", categoryName: "入浴補助用具", maker: "パナソニックエイジフリー", price: "購入対象(約15,000円)", tais: "00980-000282", icon: "fa-bath", link: "https://sumai.panasonic.jp/agefree/" },

    // Portable Toilets (New)
    { id: 19, title: "安寿 家具調トイレ セレクトR", category: "toilet", categoryName: "ポータブルトイレ", maker: "アロン化成", price: "購入対象(約50,000円)", tais: "00221-000473", icon: "fa-toilet", link: "https://www.aronkasei.co.jp/anju/" },
    { id: 20, title: "ラップポン・ブリオ", category: "toilet", categoryName: "ポータブルトイレ", maker: "日本セイフティー", price: "購入対象(約100,000円)", tais: "00942-000013", icon: "fa-toilet", link: "https://wrappon.com/" }
];

// Users Data
const usersData = [
    { id: 1, name: "田中 鈴木", careLevel: "要介護2", manager: "佐藤 恵美", itemsCount: 3 },
    { id: 2, name: "佐藤 花子", careLevel: "要介護1", manager: "伊藤 健太", itemsCount: 1 },
    { id: 3, name: "鈴木 一郎", careLevel: "要支援2", manager: "高橋 さくら", itemsCount: 2 },
    { id: 4, name: "高橋 次郎", careLevel: "要介護4", manager: "佐藤 恵美", itemsCount: 5 },
    { id: 5, name: "伊藤 三郎", careLevel: "要介護3", manager: "伊藤 健太", itemsCount: 4 }
];

// Document Templates
const templates = {
    bed: [
        {
            title: "【起き上がり困難・転倒リスク】",
            status: "変形性膝関節症および加齢に伴う下肢筋力の低下により、布団からの自力での起き上がりや立ち上がりが困難である。無理に立ち上がろうとするとバランスを崩し、転倒するリスクが高い状態にある。",
            goal: "介助者の負担を軽減しつつ、ベッドの機能を活用して安全に離床・立ち上がりを行い、日中の活動範囲を広げること。",
            reason: "背上げ機能により起き上がりを補助し、高さ調整機能を利用して両足が床にしっかりと着く高さを設定することで、膝への負担を最小限に抑え、転倒リスクを回避しつつ安全な立ち上がりを可能にするため、本製品を選定した。"
        },
        {
            title: "【呼吸器疾患・姿勢保持困難】",
            status: "慢性閉塞性肺疾患（COPD）による息切れがあり、平臥位（仰向け）での睡眠が困難である。また、体幹機能の低下により、自力での寝返りや安楽な姿勢の保持が難しい。",
            goal: "呼吸を楽にする姿勢（ファーラー位など）を保持し、良質な睡眠を確保すること。また、床ずれの発生を予防すること。",
            reason: "背上げ機能を活用することで呼吸が楽な姿勢を維持できる。また、膝上げ機能と連動させることで身体のズレを防ぎ、長時間のベッド上での生活においても安楽な姿勢を保つことができるため、本製品を選定した。"
        }
    ],
    wheelchair: [
        {
            title: "【屋外移動困難・社会参加】",
            status: "脳梗塞後遺症による右片麻痺があり、杖歩行は室内程度の短い距離に限られる。屋外では数メートルの連続歩行で疲労し、通院やデイサービス等への外出が困難な状態である。",
            goal: "安全かつ楽に屋外を移動できる手段を確保し、デイサービス等の社会参加や定期的な通院を継続すること。",
            reason: "介助者が安全に操作でき、かつ本人が疲労せずに長距離の移動が可能となる。また、通院時の車への移乗を考慮し、アームサポートの跳ね上げやフットサポートの開閉機能がある本製品が不可欠であると判断し選定した。"
        }
    ],
    walker: [
        {
            title: "【歩行不安定・選択制（貸与）】",
            status: "パーキンソン病の影響により、歩行時のすくみ足や突進歩行が見られ、自立歩行時に転倒する危険性が高い。住環境は屋内の段差が少ないが、廊下が長いため移動に不安がある。",
            goal: "歩行器の支持を活用することで姿勢を安定させ、屋内での転倒を防止し、トイレや居間への移動を自立して行えるようにすること。",
            reason: "前腕支持型の歩行器を使用することで、体重を分散し、すくみ足が起きてもバランスを保つことができるため選定した。",
            selective: "【選択制に関する同意】\n本用具は貸与と販売の選択制対象種目です。ご利用者の疾病の進行状況が予測困難であり、身体状況の変化に応じて歩行器の種類や高さを定期的に見直す（交換する）必要があるため、専門職からの指導のもと、メンテナンス体制が整っている「貸与」を選択することで同意を得た。"
        },
        {
            title: "【歩行不安定・選択制（購入）】",
            status: "加齢による下肢筋力低下があり、屋外での長距離歩行時にふらつきが見られるが、認知機能は保たれており、状態は比較的安定している。",
            goal: "近隣のスーパーへの買い物など、日々の社会生活を安全かつ自立して行えるようにすること。",
            reason: "四輪歩行器を使用することで支持基底面が広がり、歩行の安定性が確保できるとともに、疲労時に座面で休息できる機能が必要なため選定した。",
            selective: "【選択制に関する同意】\n本用具は貸与と販売の選択制対象種目です。主治医の所見やリハビリ職のアセスメントを踏まえ、今後の身体状況の急激な変化は想定されず、長期にわたる使用が見込まれる。ご本人・ご家族へ費用対効果について説明し、「購入」の方が経済的負担が軽減されると判断し同意を得た。"
        }
    ]
};

// ==========================================
// 2. DOM Elements
// ==========================================

const navLinks = document.querySelectorAll('#navLinks a');
const pageViews = document.querySelectorAll('.page-view');

const equipmentGrid = document.getElementById('equipmentGrid');
const resultCount = document.getElementById('resultCount');
const categoryFilter = document.getElementById('categoryFilter');
const makerFilter = document.getElementById('makerFilter');
const searchInput = document.getElementById('searchInput');

const usersTableBody = document.getElementById('usersTableBody');

const docCategorySelect = document.getElementById('docCategorySelect');
const docTemplateSelect = document.getElementById('docTemplateSelect');
const docPreview = document.getElementById('docPreview');

const newsContainer = document.getElementById('newsContainer');
const newsLoading = document.getElementById('newsLoading');
const newsError = document.getElementById('newsError');
const refreshNewsBtn = document.getElementById('refreshNewsBtn');

// ==========================================
// 3. Navigation Logic (SPA)
// ==========================================
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('data-target');
        if (!targetId) return;
        
        e.preventDefault();

        document.querySelectorAll('#navLinks li').forEach(li => li.classList.remove('active'));
        link.parentElement.classList.add('active');

        pageViews.forEach(view => {
            view.classList.add('hidden');
            view.classList.remove('active');
        });
        const targetView = document.getElementById(targetId);
        targetView.classList.remove('hidden');
        void targetView.offsetWidth; 
        targetView.classList.add('active');
    });
});

// ==========================================
// 4. Catalog Logic (with External Links)
// ==========================================
function renderCards(data) {
    equipmentGrid.innerHTML = '';
    resultCount.textContent = data.length;

    if (data.length === 0) {
        equipmentGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 3rem 0;">該当する用具が見つかりません。</p>';
        return;
    }

    data.forEach((item, index) => {
        const delay = index * 0.05; 
        const card = document.createElement('div');
        card.className = 'card';
        card.style.animationDelay = `${delay}s`;
        
        card.innerHTML = `
            <div class="card-img-placeholder">
                <i class="fa-solid ${item.icon}"></i>
            </div>
            <div class="card-content">
                <span class="card-category">${item.categoryName}</span>
                <h3 class="card-title">${item.title}</h3>
                <p class="card-maker"><i class="fa-solid fa-building"></i> ${item.maker}</p>
                
                <div class="card-details" style="margin-bottom: 1rem;">
                    <div class="price">${item.price}<span> ${item.price.includes('購入') ? '' : '円/月'}</span></div>
                    <div class="tais-code">TAIS: ${item.tais}</div>
                </div>
                
                <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="secondary-btn small-btn" style="width: 100%; justify-content: center; text-decoration: none;">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i> メーカーサイトで見る
                </a>
            </div>
        `;
        equipmentGrid.appendChild(card);
    });
}

function filterCatalogData() {
    const category = categoryFilter.value;
    const maker = makerFilter.value;
    const search = searchInput.value.toLowerCase();

    const filtered = equipmentData.filter(item => {
        const matchCategory = category === 'all' || item.category === category;
        const matchMaker = maker === 'all' || item.maker === maker;
        const matchSearch = item.title.toLowerCase().includes(search) || 
                            item.tais.includes(search) || 
                            item.maker.includes(search);
        
        return matchCategory && matchMaker && matchSearch;
    });

    renderCards(filtered);
}

categoryFilter.addEventListener('change', filterCatalogData);
makerFilter.addEventListener('change', filterCatalogData);
searchInput.addEventListener('input', filterCatalogData);

// ==========================================
// 5. Users Logic
// ==========================================
function renderUsersTable() {
    usersTableBody.innerHTML = '';
    usersData.forEach(user => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${user.name}</strong></td>
            <td><span class="tais-code">${user.careLevel}</span></td>
            <td>${user.manager}</td>
            <td>${user.itemsCount} 点</td>
            <td>
                <button class="secondary-btn small-btn"><i class="fa-solid fa-eye"></i> 詳細</button>
            </td>
        `;
        usersTableBody.appendChild(tr);
    });
}

// ==========================================
// 6. Documents Logic
// ==========================================
docCategorySelect.addEventListener('change', (e) => {
    const category = e.target.value;
    docTemplateSelect.innerHTML = '<option value="">選択してください</option>';
    
    if (category && templates[category]) {
        docTemplateSelect.disabled = false;
        templates[category].forEach((item, index) => {
            const option = document.createElement('option');
            option.value = index; 
            option.textContent = item.title;
            docTemplateSelect.appendChild(option);
        });
    } else {
        docTemplateSelect.disabled = true;
        docTemplateSelect.innerHTML = '<option value="">カテゴリを選択してください</option>';
        docPreview.value = "";
    }
});

docTemplateSelect.addEventListener('change', (e) => {
    const index = e.target.value;
    const category = docCategorySelect.value;
    
    if (index !== "" && category && templates[category]) {
        const template = templates[category][index];
        let text = `【現在の身体状況・環境】\n${template.status}\n\n`;
        text += `【福祉用具で達成したい目標】\n${template.goal}\n\n`;
        text += `【選定理由（根拠）】\n${template.reason}`;
        
        if (template.selective) {
            text += `\n\n${template.selective}`;
        }
        
        docPreview.value = text;
    } else {
        docPreview.value = "";
    }
});

// ==========================================
// 7. News Fetch Logic
// ==========================================
const MHLW_RSS_URL = 'https://www.mhlw.go.jp/stf/news.rdf';
const RSS2JSON_API = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(MHLW_RSS_URL)}`;
const KEYWORDS = ['介護', '福祉', '高齢', '報酬', '保険'];

async function fetchNews() {
    newsLoading.classList.remove('hidden');
    newsContainer.classList.add('hidden');
    newsError.classList.add('hidden');
    newsContainer.innerHTML = '';

    try {
        const response = await fetch(RSS2JSON_API);
        if (!response.ok) throw new Error('API Request Failed');
        
        const data = await response.json();
        if (data.status !== 'ok') throw new Error('RSS Parse Failed');

        const filteredItems = data.items.filter(item => {
            const textToSearch = (item.title + " " + (item.description || "")).toLowerCase();
            return KEYWORDS.some(keyword => textToSearch.includes(keyword));
        });

        if (filteredItems.length === 0 && data.items.length > 0) {
            filteredItems.push({
                title: "【新着情報】現在、介護・福祉関連の特筆すべき最新ニュースはありません。以下のリンクから厚労省のすべての新着情報をご確認いただけます。",
                pubDate: new Date().toISOString(),
                link: "https://www.mhlw.go.jp/"
            });
        }

        filteredItems.forEach((item, index) => {
            const dateObj = new Date(item.pubDate);
            const dateStr = `${dateObj.getFullYear()}年${dateObj.getMonth() + 1}月${dateObj.getDate()}日`;
            
            const delay = index * 0.05; 
            const a = document.createElement('a');
            a.href = item.link;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.className = 'news-item page-view';
            a.style.animationDelay = `${delay}s`;
            
            a.innerHTML = `
                <div class="news-date">${dateStr} <span class="news-source">厚生労働省</span></div>
                <div class="news-title">
                    ${item.title}
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </div>
            `;
            newsContainer.appendChild(a);
        });

        newsLoading.classList.add('hidden');
        newsContainer.classList.remove('hidden');

    } catch (error) {
        console.error("News fetch error:", error);
        newsLoading.classList.add('hidden');
        newsError.classList.remove('hidden');
    }
}

refreshNewsBtn.addEventListener('click', fetchNews);

// ==========================================
// Initialization
// ==========================================
renderCards(equipmentData);
renderUsersTable();
fetchNews(); 
