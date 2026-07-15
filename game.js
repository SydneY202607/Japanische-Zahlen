function getQueryParam(name) {
    var params = new URLSearchParams(window.location.search);
    return params.get(name);
}

function setText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
}

function showElement(el) {
    if (el) el.style.display = 'flex';
}

function hideElement(el) {
    if (el) el.style.display = 'none';
}

function toNumber(value, fallback) {
    var n = parseInt(value, 10);
    return Number.isNaN(n) ? fallback : n;
}

function toHiragana(char) {
    var katakanaMap = {
        'ア': 'あ', 'イ': 'い', 'ウ': 'う', 'エ': 'え', 'オ': 'お',
        'カ': 'か', 'キ': 'き', 'ク': 'く', 'ケ': 'け', 'コ': 'こ',
        'サ': 'さ', 'シ': 'し', 'ス': 'す', 'セ': 'せ', 'ソ': 'そ',
        'タ': 'た', 'チ': 'ち', 'ツ': 'つ', 'テ': 'て', 'ト': 'と',
        'ナ': 'な', 'ニ': 'に', 'ヌ': 'ぬ', 'ネ': 'ね', 'ノ': 'の',
        'ハ': 'は', 'ヒ': 'ひ', 'フ': 'ふ', 'ヘ': 'へ', 'ホ': 'ほ',
        'マ': 'ま', 'ミ': 'み', 'ム': 'む', 'メ': 'め', 'モ': 'も',
        'ヤ': 'や', 'ユ': 'ゆ', 'ヨ': 'よ',
        'ラ': 'ら', 'リ': 'り', 'ル': 'る', 'レ': 'れ', 'ロ': 'ろ',
        'ワ': 'わ', 'ヲ': 'を', 'ン': 'ん',
        'ガ': 'が', 'ギ': 'ぎ', 'グ': 'ぐ', 'ゲ': 'げ', 'ゴ': 'ご',
        'ザ': 'ざ', 'ジ': 'じ', 'ズ': 'ず', 'ゼ': 'ぜ', 'ゾ': 'ぞ',
        'ダ': 'だ', 'ヂ': 'ぢ', 'ヅ': 'づ', 'デ': 'で', 'ド': 'ど',
        'バ': 'ば', 'ビ': 'び', 'ブ': 'ぶ', 'ベ': 'べ', 'ボ': 'ぼ',
        'パ': 'ぱ', 'ピ': 'ぴ', 'プ': 'ぷ', 'ペ': 'ぺ', 'ポ': 'ぽ',
        'ァ': 'ぁ', 'ィ': 'ぃ', 'ゥ': 'ぅ', 'ェ': 'ぇ', 'ォ': 'ぉ',
        'ャ': 'ゃ', 'ュ': 'ゅ', 'ョ': 'ょ', 'ッ': 'っ', 'ヮ': 'わ'
    };
    return katakanaMap[char] || char;
}

function normalizeJapaneseInput(value) {
    if (!value) {
        return '';
    }

    var normalized = value.toLowerCase().trim();
    var kanjiMap = {
        '一': 'いち', '二': 'に', '三': 'さん', '四': 'よん', '五': 'ご',
        '六': 'ろく', '七': 'なな', '八': 'はち', '九': 'きゅう',
        '〇': 'ぜろ', '零': 'れい', '十': 'じゅう', '百': 'ひゃく',
        '千': 'せん', '万': 'まん'
    };
    var out = '';

    for (var i = 0; i < normalized.length; i++) {
        var ch = normalized.charAt(i);
        if (kanjiMap[ch]) {
            out += kanjiMap[ch];
        } else if (ch >= 'ァ' && ch <= 'ヺ') {
            out += toHiragana(ch);
        } else {
            out += ch;
        }
    }

    return out.replace(/\s+/g, '').replace(/[、。！？]/g, '');
}

function japaneseDigits(value) {
    var map = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう'];
    return map[value] || '';
}

function japaneseHundreds(value) {
    var map = ['', 'ひゃく', 'にひゃく', 'さんびゃく', 'よんひゃく', 'ごひゃく', 'ろっぴゃく', 'ななひゃく', 'はっぴゃく', 'きゅうひゃく'];
    return map[value] || '';
}

function japaneseThousands(value) {
    var map = ['', 'せん', 'にせん', 'さんぜん', 'よんせん', 'ごせん', 'ろくせん', 'ななせん', 'はっせん', 'きゅうせん'];
    return map[value] || '';
}

function japaneseTenThousand(value) {
    var map = ['', 'まん', 'にまん', 'さんまん', 'よんまん', 'ごまん', 'ろくまん', 'ななまん', 'はちまん', 'きゅうまん'];
    return map[value] || '';
}

function japaneseReading(value) {
    if (value === 0) {
        return 'ぜろ';
    }
    if (value < 10) {
        return japaneseDigits(value);
    }
    if (value < 20) {
        return value === 10 ? 'じゅう' : 'じゅう' + japaneseDigits(value - 10);
    }
    if (value < 100) {
        var tens = Math.floor(value / 10);
        var rem = value % 10;
        return (tens === 1 ? 'じゅう' : japaneseDigits(tens) + 'じゅう') + (rem ? japaneseDigits(rem) : '');
    }
    if (value < 1000) {
        var hundreds = Math.floor(value / 100);
        var rem = value % 100;
        return (hundreds === 1 ? 'ひゃく' : japaneseHundreds(hundreds)) + (rem ? japaneseReading(rem) : '');
    }
    if (value < 10000) {
        var thousands = Math.floor(value / 1000);
        var rem = value % 1000;
        return (thousands === 1 ? 'せん' : japaneseThousands(thousands)) + (rem ? japaneseReading(rem) : '');
    }

    var tenThousands = Math.floor(value / 10000);
    var rem = value % 10000;
    return (tenThousands === 1 ? 'いち' : japaneseDigits(tenThousands)) + japaneseTenThousand(tenThousands) + (rem ? japaneseReading(rem) : '');
}

function getAcceptedJapaneseForms(value) {
    var forms = new Set();
    var reading = japaneseReading(value);
    if (reading) {
        forms.add(normalizeJapaneseInput(reading));
    }

    var alternates = [
        reading.replace(/よん/g, 'し'),
        reading.replace(/なな/g, 'しち'),
        reading.replace(/きゅう/g, 'く')
    ];

    alternates.forEach(function (entry) {
        if (entry && entry !== reading) {
            forms.add(normalizeJapaneseInput(entry));
        }
    });

    return Array.from(forms);
}

function isCorrectJapaneseAnswer(inputValue, expectedNumber) {
    var normalizedInput = normalizeJapaneseInput(inputValue);
    if (!normalizedInput) {
        return false;
    }

    return getAcceptedJapaneseForms(expectedNumber).indexOf(normalizedInput) !== -1;
}

function ensureBackgroundAudio() {
    var existing = document.getElementById('bg-audio');
    if (existing) {
        return existing;
    }

    var audio = document.createElement('audio');
    audio.id = 'bg-audio';
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0.3;

    var source = document.createElement('source');
    source.src = 'music.mp3';
    source.type = 'audio/mpeg';
    audio.appendChild(source);
    document.body.appendChild(audio);
    return audio;
}

function startBackgroundAudio() {
    var audio = ensureBackgroundAudio();
    if (audio && audio.paused) {
        audio.play().catch(function () {});
    }
}

function ensureWrongAnswerAudio() {
    var existing = document.getElementById('wrong-answer-audio');
    if (existing) {
        return existing;
    }

    var audio = document.createElement('audio');
    audio.id = 'wrong-answer-audio';
    audio.preload = 'auto';
    audio.volume = 1.0;

    var source = document.createElement('source');
    source.src = 'DrumSound.mp3';
    source.type = 'audio/mpeg';
    audio.appendChild(source);
    document.body.appendChild(audio);
    return audio;
}

function playWrongAnswerSound() {
    var audio = ensureWrongAnswerAudio();
    if (!audio) {
        return;
    }

    try {
        audio.currentTime = 0;
        audio.play().catch(function () {});
    } catch (error) {
        // Ignore playback errors if the file is not available yet.
    }
}

startBackgroundAudio();
document.addEventListener('click', startBackgroundAudio);
document.addEventListener('keydown', startBackgroundAudio);

var resultLabels = {
    correct: '正しい',
    wrong: '違う',
    skipped: 'スキップする'
};

var statsStorageKey = 'japanese-stats-history';

function readStatsEntries() {
    try {
        var stored = window.localStorage.getItem(statsStorageKey);
        if (!stored) {
            return [];
        }
        var parsed = JSON.parse(stored);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        return [];
    }
}

function saveStatsEntries(entries) {
    try {
        window.localStorage.setItem(statsStorageKey, JSON.stringify(entries));
    } catch (error) {
        // Ignore storage failures silently.
    }
}

function addStatsEntry(entry) {
    var entries = readStatsEntries();
    entries.push(entry);
    if (entries.length > 4000) {
        entries = entries.slice(entries.length - 4000);
    }
    saveStatsEntries(entries);
}

function saveSessionStatsSummary(results, mode, range, limit, title) {
    var correctCount = results.filter(function (item) { return item.correct; }).length;
    var incorrectCount = results.filter(function (item) { return !item.correct && !item.skipped; }).length;
    var skippedCount = results.filter(function (item) { return item.skipped; }).length;

    var summary = {
        type: 'session',
        correct: correctCount,
        wrong: incorrectCount,
        skipped: skippedCount,
        total: results.length,
        timestamp: Date.now(),
        mode: mode || 'Limited',
        range: title || ('1-' + range),
        limit: limit
    };

    addStatsEntry(summary);
    return summary;
}

window.addEventListener('DOMContentLoaded', function () {
    var range = toNumber(document.body.dataset.range, 20);
    var title = document.body.dataset.title || '';
    var mode = getQueryParam('mode');
    var limitParam = getQueryParam('limit');
    var isEndless = mode === 'endless';
    var limit = isEndless ? 0 : toNumber(limitParam, 0);
    var elNumber = document.getElementById('random-number');
    var startBtn = document.getElementById('start-btn');
    var answerArea = document.getElementById('answer-area');
    var input = document.getElementById('user-input');
    var submitBtn = document.getElementById('submit-text-btn');
    var skipBtn = document.getElementById('skip-btn');
    var continueBtn = document.getElementById('continue-btn');
    var status = document.getElementById('status');
    var remainingLabel = document.getElementById('remaining-label');
    var resultsScreen = document.getElementById('results-screen');
    var resultsSummary = document.getElementById('results-summary');
    var resultsChart = document.getElementById('results-chart');
    var resultsList = document.getElementById('results-list');
    var resultsBackBtn = document.getElementById('results-back-btn');
    var resultsMenuBtn = document.getElementById('results-menu-btn');

    var recent = [];
    var maxRecent = 8;
    var shownCount = 0;
    var currentNumber = null;
    var feedbackOverlay = null;
    var feedbackTimer = null;
    var sessionResults = [];
    var sessionSummarySaved = false;

    if (!isEndless && limit <= 0) {
        limit = 20;
    }

    var style = document.createElement('style');
    style.textContent = '.feedback-overlay { position: fixed; inset: 0; pointer-events: none; z-index: 4; opacity: 0; transition: opacity 220ms ease; } .feedback-overlay.correct { background: rgba(40, 167, 69, 0.16); } .feedback-overlay.incorrect { background: rgba(220, 53, 69, 0.16); } .feedback-overlay.show { opacity: 1; } .results-screen { position: fixed; inset: 0; display: none; align-items: center; justify-content: center; padding: 24px; background: rgba(15, 23, 42, 0.72); z-index: 10; } .results-card { width: min(720px, 100%); max-height: 85vh; overflow-y: auto; border-radius: 24px; background: rgba(255,255,255,0.96); padding: 24px; box-shadow: 0 24px 70px rgba(0,0,0,0.25); text-align: center; } .results-card h2 { margin-top: 0; } .results-summary { margin: 12px 0 16px; font-size: 1.05rem; color: #334155; } .results-chart { display: flex; justify-content: center; margin: 12px 0 20px; } .results-list { display: grid; gap: 10px; text-align: left; } .result-item { padding: 10px 12px; border-radius: 12px; border: 1px solid rgba(15,23,42,0.08); } .result-item.correct { background: rgba(40, 167, 69, 0.16); } .result-item.incorrect { background: rgba(220, 53, 69, 0.16); } .result-item.skipped { background: rgba(148, 163, 184, 0.24); } .results-actions { margin-top: 18px; } .results-actions button { padding: 12px 16px; border: none; border-radius: 12px; background: #747f96; color: #fff; cursor: pointer; }';
    document.head.appendChild(style);

    function ensureFeedbackOverlay() {
        if (!feedbackOverlay) {
            feedbackOverlay = document.createElement('div');
            feedbackOverlay.className = 'feedback-overlay';
            feedbackOverlay.setAttribute('aria-hidden', 'true');
            document.body.appendChild(feedbackOverlay);
        }
        return feedbackOverlay;
    }

    function showFeedback(isCorrect) {
        var overlay = ensureFeedbackOverlay();
        overlay.className = 'feedback-overlay show ' + (isCorrect ? 'correct' : 'incorrect');
        if (feedbackTimer) {
            window.clearTimeout(feedbackTimer);
        }
        feedbackTimer = window.setTimeout(function () {
            overlay.className = 'feedback-overlay';
        }, 350);
    }

    function updateRemaining() {
        if (!remainingLabel) return;
        if (isEndless) {
            remainingLabel.textContent = 'Endless mode';
        } else {
            var completedCount = sessionResults.length;
            var remaining = Math.max(limit - completedCount, 0);
            remainingLabel.textContent = 'Remaining: ' + remaining;
            if (remaining === 0 && completedCount >= limit) {
                if (submitBtn) submitBtn.disabled = true;
                if (skipBtn) skipBtn.disabled = true;
                if (input) input.disabled = true;
                if (status) status.textContent = 'Session complete. View your results below.';
            }
        }
    }

    function buildPieChartSVG(correct, incorrect, skipped) {
        var total = correct + incorrect + skipped;
        if (total === 0) {
            return '<svg width="220" height="220" viewBox="0 0 120 120"><circle cx="60" cy="60" r="40" fill="none" stroke="#e2e8f0" stroke-width="24"></circle></svg>';
        }

        function polarToCartesian(cx, cy, r, angleInDegrees) {
            var angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
            return {
                x: cx + (r * Math.cos(angleInRadians)),
                y: cy + (r * Math.sin(angleInRadians))
            };
        }

        function describeArc(cx, cy, r, startAngle, endAngle) {
            var start = polarToCartesian(cx, cy, r, endAngle);
            var end = polarToCartesian(cx, cy, r, startAngle);
            var largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
            return ['M', start.x, start.y, 'A', r, r, 0, largeArcFlag, 0, end.x, end.y, 'L', cx, cy, 'Z'].join(' ');
        }

        var slices = [
            { value: correct, color: '#28a745' },
            { value: incorrect, color: '#dc3545' },
            { value: skipped, color: '#94a3b8' }
        ];
        var currentAngle = 0;
        var paths = [];
        slices.forEach(function (slice) {
            if (!slice.value) return;
            var angleSize = (slice.value / total) * 360;
            var endAngle = currentAngle + angleSize;
            paths.push('<path d="' + describeArc(60, 60, 40, currentAngle, endAngle) + '" fill="' + slice.color + '"></path>');
            currentAngle = endAngle;
        });

        return '<svg width="220" height="220" viewBox="0 0 120 120">' + paths.join('') + '<circle cx="60" cy="60" r="24" fill="#fff"></circle></svg>';
    }

    function showResultsScreen() {
        if (isEndless || !resultsScreen) {
            return;
        }
        if (!sessionSummarySaved) {
            saveSessionStatsSummary(sessionResults, isEndless ? 'Endless' : 'Limited', range, isEndless ? null : limit, title);
            sessionSummarySaved = true;
        }

        var correctCount = sessionResults.filter(function (item) { return item.correct; }).length;
        var incorrectCount = sessionResults.filter(function (item) { return !item.correct && !item.skipped; }).length;
        var skippedCount = sessionResults.filter(function (item) { return item.skipped; }).length;

        if (resultsSummary) {
            resultsSummary.innerHTML = '<strong>' + resultLabels.correct + ':</strong> ' + correctCount + ' · <strong>' + resultLabels.wrong + ':</strong> ' + incorrectCount + ' · <strong>' + resultLabels.skipped + ':</strong> ' + skippedCount;
        }
        if (resultsChart) {
            resultsChart.innerHTML = buildPieChartSVG(correctCount, incorrectCount, skippedCount);
        }
        if (resultsList) {
            resultsList.innerHTML = sessionResults.map(function (item) {
                var stateClass = item.skipped ? 'skipped' : (item.correct ? 'correct' : 'incorrect');
                var stateLabel = item.skipped ? resultLabels.skipped : (item.correct ? resultLabels.correct : resultLabels.wrong);
                var answerText = item.answer ? ' — ' + item.answer : '';
                return '<div class="result-item ' + stateClass + '"><strong>' + item.number + '</strong> · ' + item.reading + answerText + ' · <em>' + stateLabel + '</em></div>';
            }).join('');
        }

        if (resultsScreen) resultsScreen.style.display = 'flex';
        if (answerArea) answerArea.style.display = 'none';
        if (startBtn) startBtn.style.display = 'none';
        if (submitBtn) submitBtn.disabled = true;
        if (skipBtn) skipBtn.style.display = 'none';
        if (continueBtn) continueBtn.style.display = 'none';
        if (input) input.disabled = true;
        if (status) status.textContent = 'Session complete.';
        if (remainingLabel) remainingLabel.textContent = 'Results';
    }

    function pickNumber() {
        var all = [];
        for (var i = 1; i <= range; i++) {
            all.push(i);
        }
        var available = all.filter(function (n) {
            return recent.indexOf(n) === -1;
        });
        if (available.length === 0) {
            recent = [];
            available = all.slice();
        }
        var chosen = available[Math.floor(Math.random() * available.length)];
        recent.push(chosen);
        if (recent.length > maxRecent) {
            recent.shift();
        }
        return chosen;
    }

    function showNumber(num, shouldCount) {
        currentNumber = num;
        if (elNumber) {
            elNumber.textContent = num;
        }
        if (shouldCount !== false) {
            shownCount += 1;
            updateRemaining();
        }
    }

    function recordResult(number, reading, answer, correct, skipped) {
        var entry = {
            number: number,
            reading: reading,
            answer: answer,
            correct: !!correct,
            skipped: !!skipped,
            timestamp: Date.now(),
            mode: isEndless ? 'Endless' : 'Limited',
            range: title || ('1-' + range),
            limit: isEndless ? null : limit
        };
        sessionResults.push(entry);
        addStatsEntry(entry);
        updateRemaining();
    }

    function resetForNextQuestion() {
        if (input) {
            input.value = '';
            input.disabled = false;
            input.focus();
        }
        if (submitBtn) {
            submitBtn.disabled = true;
        }
        if (continueBtn) {
            continueBtn.style.display = 'none';
        }
    }

    function showContinueButton() {
        if (continueBtn) {
            continueBtn.style.display = 'inline-block';
        }
        if (input) {
            input.disabled = true;
        }
        if (submitBtn) {
            submitBtn.disabled = true;
        }
    }

    function startGame() {
        sessionSummarySaved = false;
        var number = pickNumber();
        showNumber(number, true);
        if (answerArea) answerArea.style.display = 'flex';
        if (startBtn) startBtn.style.display = 'none';
        if (continueBtn) continueBtn.style.display = 'none';
        if (input) input.disabled = false;
        if (status) status.textContent = '番号を見て、日本語で答えてください。';
    }

    function submitNext() {
        var answerText = '';
        if (input) {
            answerText = input.value.trim();
            if (!answerText) {
                return;
            }
            input.value = '';
        }
        if (submitBtn) submitBtn.disabled = true;

        var isCorrect = false;
        if (currentNumber !== null) {
            isCorrect = isCorrectJapaneseAnswer(answerText, currentNumber);
        }
        showFeedback(isCorrect);

        if (currentNumber !== null) {
            recordResult(currentNumber, japaneseReading(currentNumber), answerText, isCorrect, false);
        }

        if (isCorrect) {
            if (status) {
                status.textContent = '正解！続けるには「次へ」を押してください。';
            }
        } else {
            playWrongAnswerSound();
            if (elNumber) {
                elNumber.textContent = currentNumber;
            }
            if (status) {
                status.textContent = '不正解でした。正解は ' + japaneseReading(currentNumber) + ' です。続けるには「次へ」を押してください。';
            }
        }

        if (!isEndless && sessionResults.length >= limit) {
            showResultsScreen();
            return;
        }

        showContinueButton();
    }

    function continueToNext() {
        if (!isEndless && shownCount >= limit) {
            return;
        }
        var nextNumber = pickNumber();
        showNumber(nextNumber, true);
        if (status) {
            status.textContent = '次の番号です。';
        }
        resetForNextQuestion();
    }

    function skipNext() {
        if (!isEndless && shownCount >= limit) {
            return;
        }
        var promptNumber = currentNumber;
        var number = pickNumber();
        if (promptNumber !== null) {
            recordResult(promptNumber, japaneseReading(promptNumber), '', false, true);
        }
        showNumber(number, true);
        if (status) status.textContent = 'スキップしました。次の番号です。';
        if (!isEndless && sessionResults.length >= limit) {
            showResultsScreen();
            return;
        }
        resetForNextQuestion();
    }

    if (startBtn) {
        startBtn.addEventListener('click', startGame);
    }
    if (submitBtn) {
        submitBtn.addEventListener('click', submitNext);
    }
    if (continueBtn) {
        continueBtn.addEventListener('click', continueToNext);
    }
    if (skipBtn) {
        skipBtn.addEventListener('click', skipNext);
    }
    if (resultsBackBtn) {
        resultsBackBtn.addEventListener('click', function () {
            if (resultsScreen) resultsScreen.style.display = 'none';
            sessionResults = [];
            sessionSummarySaved = false;
            recent = [];
            shownCount = 0;
            currentNumber = null;
            if (startBtn) startBtn.style.display = 'inline-block';
            if (answerArea) answerArea.style.display = 'none';
            if (input) input.value = '';
            if (status) status.textContent = '「始めよう」を押して始めましょう。';
            updateRemaining();
        });
    }
    if (resultsMenuBtn) {
        resultsMenuBtn.addEventListener('click', function () {
            window.location.href = 'index.html';
        });
    }
    if (input) {
        input.addEventListener('input', function () {
            if (submitBtn) {
                submitBtn.disabled = input.value.trim() === '';
            }
        });
    }
});
