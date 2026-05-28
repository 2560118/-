/**
 * =========================================
 * 【共創工学部紹介Webサイト スクリプト】
 * =========================================
 * このJavaScriptでは、Webサイトに「動き（動的な変化や操作）」を追加します。
 * 初心者でも分かるように、処理の流れや関数・イベントの役割を詳しく解説しています。
 */

// ページが完全に読み込まれてからスクリプトを実行するようにします。
document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 【1. ヘッダーのスクロール演出】
    // スクロールした際にヘッダーの見た目を少し変化させる処理です。
    // ==========================================
    const header = document.querySelector('.site-header');

    window.addEventListener('scroll', () => {
        // 現在のスクロール位置が50pxを超えていたら、ヘッダーにクラスを付与します。
        if (window.scrollY > 50) {
            header.classList.add('scrolled'); // style.css側で.scrolledに対するデザインを追加できます
        } else {
            header.classList.remove('scrolled');
        }
    });


    // ==========================================
    // 【2. スクロール連動フェードインアニメーション】
    // 画面をスクロールして要素が目に入った時に、フワッと表示させる演出です。
    // ブラウザの「Intersection Observer（交差監視）」機能を使います。
    // ==========================================
    
    // 監視する対象（HTML内で「.scroll-reveal」クラスがついているすべての要素）を取得します
    const revealElements = document.querySelectorAll('.scroll-reveal');

    // 監視設定（どのタイミングでアニメーションを開始するか）
    const observerOptions = {
        root: null,         // 画面全体（ビューポート）を基準にします
        rootMargin: '0px',  // 画面端からのマージン
        threshold: 0.15     // 対象要素が15%以上画面に入ったら実行します
    };

    // 監視した時の処理を定義します
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // 要素が画面内に入ってきた場合（isIntersecting が true のとき）
            if (entry.isIntersecting) {
                // HTML要素に「active」というクラスを追加します（CSS側で不透明度を1にします）
                entry.target.classList.add('active');
                // 一度表示されたら監視を終了し、何度もアニメーションが動くのを防ぎます
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // すべての対象要素に対して、監視を開始します
    revealElements.forEach(element => {
        observer.observe(element);
    });


    // ==========================================
    // 【3. 共創適性ミニチェック（診断機能）】
    // チェックボックスの選択状態に応じて診断結果を動的に表示します。
    // ==========================================

    // HTMLの部品（DOM要素）をJavaScriptで操作するために、ID名を使って取得します
    const btnDiagnose = document.getElementById('btn-diagnose');
    const btnReset = document.getElementById('btn-reset');
    const diagnosticForm = document.getElementById('diagnostic-form');
    const diagnosticResult = document.getElementById('diagnostic-result');
    const scoreNumber = document.getElementById('score-number');
    const resultTitle = document.getElementById('result-title');
    const resultDesc = document.getElementById('result-desc');

    // 「診断する」ボタンがクリックされたときの処理
    btnDiagnose.addEventListener('click', () => {
        // 質問のチェックボックスをすべて取得します
        const q1 = document.getElementById('q1').checked;
        const q2 = document.getElementById('q2').checked;
        const q3 = document.getElementById('q3').checked;

        // チェックが入っている数を数えます（trueは数値の 1 に、falseは 0 に変換されます）
        const scoreCount = (q1 ? 1 : 0) + (q2 ? 1 : 0) + (q3 ? 1 : 0);

        // スコア（%）を計算します（0個=0%, 1個=33%, 2個=66%, 3個=100%）
        let percent = 0;
        if (scoreCount === 1) percent = 33;
        else if (scoreCount === 2) percent = 66;
        else if (scoreCount === 3) percent = 100;

        // 診断内容のパターンを決定します（条件分岐：if文）
        let title = "";
        let description = "";

        if (percent === 100) {
            title = "✨ 共創イノベータータイプ（適性度：星5つ）";
            description = "あなたはIT、デザイン、そして社会への興味が非常に高く、チームで新しいモノを作ることが大好きな「共創イノベーター」！共創工学部のPBL（課題解決型授業）でその力をさらに伸ばせば、未来を大きく変えるリーダーになれるでしょう！";
        } else if (percent === 66) {
            title = "💡 共創クリエイタータイプ（適性度：星4つ）";
            description = "あなたは異なる分野を掛け合わせたり、仲間と協力して物事を進めたりするセンスが十分に備わっています！共創工学部で体系的なデザイン思考や最新のAI技術を学ぶことで、アイデアを具現化する力が爆発的に向上します。";
        } else if (percent === 33) {
            title = "🌱 共創スペシャリストタイプ（適性度：星3つ）";
            description = "あなたは特定の専門分野や、身近な課題を見つけることに高い関心を持っています。本学部で「多様な仲間とチームを組んで掛け算を起こす」体験を積むことで、あなたの個性が何倍にも輝くはずです！";
        } else {
            title = "🚀 共創チャレンジャータイプ（適性度：星2つ）";
            description = "現在はまだ自分の適性が分からないかもしれませんが、それこそが無限の可能性の証！共創工学部はゼロからITやデザインを学び、社会で活躍するための土台を作る場所です。オープンキャンパスで新しい世界をのぞいてみませんか？";
        }

        // 診断フォームを隠し、診断結果を表示します
        diagnosticForm.classList.add('hidden');
        diagnosticResult.classList.remove('hidden');

        // 【数値を0から目標値までカウントアップさせるアニメーション】
        animateScore(percent);

        // 診断結果のタイトルと説明を書き換えます
        resultTitle.textContent = title;
        resultDesc.textContent = description;
    });

    // 診断結果の数値をカウントアップ表示する関数
    function animateScore(targetScore) {
        let currentScore = 0;
        const duration = 800; // アニメーションにかける総時間（ミリ秒）
        const startTime = performance.now();

        // 繰り返し数字を書き換える関数
        function updateNumber(currentTime) {
            const elapsedTime = currentTime - startTime;
            // 経過時間の割合を計算（最大1）
            const progress = Math.min(elapsedTime / duration, 1);
            
            // イージング効果（徐々にゆっくりにする数式）を適用して、現在の数値を計算します
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            currentScore = Math.floor(easeProgress * targetScore);
            
            // 画面の数字を更新します
            scoreNumber.textContent = currentScore;

            if (progress < 1) {
                // 次の描画フレームでもう一度この関数を呼び出します
                requestAnimationFrame(updateNumber);
            }
        }

        // カウントアップ開始
        requestAnimationFrame(updateNumber);
    }

    // 「もう一度診断する」ボタンがクリックされたときの処理
    btnReset.addEventListener('click', () => {
        // チェックボックスの選択をすべてクリア（リセット）します
        document.getElementById('q1').checked = false;
        document.getElementById('q2').checked = false;
        document.getElementById('q3').checked = false;

        // 表示を切り替えて元に戻します
        diagnosticResult.classList.add('hidden');
        diagnosticForm.classList.remove('hidden');
        scoreNumber.textContent = "0";
    });

});
