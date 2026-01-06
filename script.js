document.addEventListener('DOMContentLoaded', () => {
    // Translation Dictionary
    const translations = {
        en: {
            'page-title': 'Hasana Taqseem | Intelligent Finance',
            'subtitle': 'Wealth is a mindset, not just a number.',
            'nudge-default': '"Pay yourself first."',
            'section-foundation': 'The Foundation',
            'section-habits': 'Daily Habits',
            'section-future': 'The Past & The Future',
            'label-salary': 'Monthly Income (Salary)',
            'label-fixed': 'Fixed Expenses (Rent, Bills, Subscriptions)',
            'label-daily': 'Estimated Daily Spending (Food, Transport)',
            'label-debts': 'Total Debts',
            'label-goal': 'Savings Goal',
            'tip-asset': 'Is that subscription an asset or a liability?',
            'btn-analyze': 'Analyze My Finances',
            'result-complete': 'Analysis Complete',
            'result-pay-first': 'Pay Yourself First',
            'result-pay-desc': 'Before bills, before food. This is for your freedom.',
            'result-safe-spend': 'Safe to Spend',
            'result-after-savings': 'After savings & bills',
            'result-safety-net': 'Safety Net Target',
            'result-6-months': '6 Months of Expenses',
            'result-wealth': 'Wealth Allocator',
            'footer-built': 'Built with discipline.',
            'nudge-salary': 'Your income is your tool. How will you use it?',
            'nudge-fixed': 'Keep these low. They are the enemies of freedom.',
            'nudge-daily': 'Small leaks sink great ships.',
            'nudge-debts': 'Debt is a shackle. Break free.',
            'advice-path': 'You are on the path to building wealth.',
            'advice-deficit': 'STOP. You are living above your means. Cut \'liabilities\' immediately.',
            'advice-surplus': 'Excellent. You have a surplus. BUY ASSETS now.',
            'alert-income': 'Please enter your monthly income to start.',
            'guide-text': '💡 Enter your income and expenses below, then click "Analyze" to get personalized financial advice.'
        },
        ur: {
            'page-title': 'حسنہ تقسیم | ذہین مالیات',
            'subtitle': 'دولت ایک ذہنیت ہے، صرف ایک نمبر نہیں۔',
            'nudge-default': '"پہلے خود کو ادا کریں۔"',
            'section-foundation': 'بنیاد',
            'section-habits': 'روزانہ کی عادات',
            'section-future': 'ماضی اور مستقبل',
            'label-salary': 'ماہانہ آمدنی (تنخواہ)',
            'label-fixed': 'مقررہ اخراجات (کرایہ، بل، سبسکرپشن)',
            'label-daily': 'تخمینی روزانہ خرچ (خوراک، نقل و حمل)',
            'label-debts': 'کل قرضے',
            'label-goal': 'بچت کا ہدف',
            'tip-asset': 'کیا یہ سبسکرپشن ایک اثاثہ ہے یا ذمہ داری؟',
            'btn-analyze': 'میرے مالیات کا تجزیہ کریں',
            'result-complete': 'تجزیہ مکمل',
            'result-pay-first': 'پہلے خود کو ادا کریں',
            'result-pay-desc': 'بلوں سے پہلے، کھانے سے پہلے۔ یہ آپ کی آزادی کے لیے ہے۔',
            'result-safe-spend': 'خرچ کرنا محفوظ',
            'result-after-savings': 'بچت اور بلوں کے بعد',
            'result-safety-net': 'حفاظتی جال کا ہدف',
            'result-6-months': '6 ماہ کے اخراجات',
            'result-wealth': 'دولت تقسیم کار',
            'footer-built': 'نظم و ضبط کے ساتھ بنایا گیا۔',
            'nudge-salary': 'آپ کی آمدنی آپ کا آلہ ہے۔ آپ اسے کیسے استعمال کریں گے؟',
            'nudge-fixed': 'انہیں کم رکھیں۔ یہ آزادی کے دشمن ہیں۔',
            'nudge-daily': 'چھوٹے رساو بڑے جہاز ڈوبا دیتے ہیں۔',
            'nudge-debts': 'قرض ایک زنجیر ہے۔ آزاد ہو جائیں۔',
            'advice-path': 'آپ دولت بنانے کی راہ پر ہیں۔',
            'advice-deficit': 'رکیں۔ آپ اپنی استطاعت سے زیادہ زندگی گزار رہے ہیں۔ فوری طور پر "ذمہ داریاں" کم کریں۔',
            'advice-surplus': 'بہترین۔ آپ کے پاس اضافی رقم ہے۔ ابھی اثاثے خریدیں۔',
            'alert-income': 'شروع کرنے کے لیے براہ کرم اپنی ماہانہ آمدنی درج کریں۔',
            'guide-text': '💡 ذیل میں اپنی آمدنی اور اخراجات درج کریں، پھر ذاتی مالیاتی مشورہ حاصل کرنے کے لیے "تجزیہ کریں" پر کلک کریں۔'
        },
        hi: {
            'page-title': 'हसना तक़सीम | बुद्धिमान वित्त',
            'subtitle': 'धन एक मानसिकता है, केवल एक संख्या नहीं।',
            'nudge-default': '"पहले खुद को भुगतान करें।"',
            'section-foundation': 'नींव',
            'section-habits': 'दैनिक आदतें',
            'section-future': 'अतीत और भविष्य',
            'label-salary': 'मासिक आय (वेतन)',
            'label-fixed': 'निश्चित खर्च (किराया, बिल, सदस्यता)',
            'label-daily': 'अनुमानित दैनिक खर्च (भोजन, परिवहन)',
            'label-debts': 'कुल कर्ज',
            'label-goal': 'बचत लक्ष्य',
            'tip-asset': 'क्या वह सदस्यता एक संपत्ति है या देयता?',
            'btn-analyze': 'मेरे वित्त का विश्लेषण करें',
            'result-complete': 'विश्लेषण पूर्ण',
            'result-pay-first': 'पहले खुद को भुगतान करें',
            'result-pay-desc': 'बिलों से पहले, भोजन से पहले। यह आपकी स्वतंत्रता के लिए है।',
            'result-safe-spend': 'खर्च करना सुरक्षित',
            'result-after-savings': 'बचत और बिलों के बाद',
            'result-safety-net': 'सुरक्षा जाल लक्ष्य',
            'result-6-months': '6 महीने के खर्च',
            'result-wealth': 'धन आवंटक',
            'footer-built': 'अनुशासन के साथ बनाया गया।',
            'nudge-salary': 'आपकी आय आपका उपकरण है। आप इसका उपयोग कैसे करेंगे?',
            'nudge-fixed': 'इन्हें कम रखें। ये स्वतंत्रता के दुश्मन हैं।',
            'nudge-daily': 'छोटे रिसाव बड़े जहाज डुबो देते हैं।',
            'nudge-debts': 'कर्ज एक बेड़ी है। मुक्त हो जाओ।',
            'advice-path': 'आप धन निर्माण के मार्ग पर हैं।',
            'advice-deficit': 'रुकें। आप अपनी क्षमता से अधिक जी रहे हैं। तुरंत "देयताएं" कम करें।',
            'advice-surplus': 'उत्कृष्ट। आपके पास अधिशेष है। अभी संपत्ति खरीदें।',
            'alert-income': 'शुरू करने के लिए कृपया अपनी मासिक आय दर्ज करें।',
            'guide-text': '💡 नीचे अपनी आय और खर्च दर्ज करें, फिर व्यक्तिगत वित्तीय सलाह प्राप्त करने के लिए "विश्लेषण करें" पर क्लिक करें।'
        }
    };

    // Behavioral Economics Quotes database (multilingual)
    const quotes = {
        en: [
            { text: "Do not save what is left after spending, but spend what is left after saving.", author: "Warren Buffett" },
            { text: "Rich people acquire assets. The poor and middle class acquire liabilities that they think are assets.", author: "Robert Kiyosaki" },
            { text: "Wealth is what you don't see.", author: "Morgan Housel" },
            { text: "A part of all I earn is mine to keep.", author: "The Richest Man in Babylon" },
            { text: "You must pay yourself first.", author: "David Bach" },
            { text: "Spending money to show people how much money you have is the fastest way to have less money.", author: "Morgan Housel" },
            { text: "Live below your means and invest the difference.", author: "Common Wisdom" }
        ],
        ur: [
            { text: "خرچ کرنے کے بعد جو بچ جائے اسے نہ بچائیں، بلکہ بچانے کے بعد جو بچ جائے اسے خرچ کریں۔", author: "وارن بفیٹ" },
            { text: "امیر لوگ اثاثے حاصل کرتے ہیں۔ غریب اور متوسط طبقہ ذمہ داریاں حاصل کرتا ہے جنہیں وہ اثاثے سمجھتے ہیں۔", author: "رابرٹ کیوساکی" },
            { text: "دولت وہ ہے جو آپ نہیں دیکھتے۔", author: "مورگن ہاؤسل" },
            { text: "میری کمائی کا ایک حصہ میرا ہے رکھنے کے لیے۔", author: "بابل کا امیر ترین آدمی" },
            { text: "آپ کو پہلے خود کو ادا کرنا چاہیے۔", author: "ڈیوڈ باخ" },
            { text: "لوگوں کو دکھانے کے لیے پیسہ خرچ کرنا کہ آپ کے پاس کتنا پیسہ ہے، کم پیسہ رکھنے کا تیز ترین طریقہ ہے۔", author: "مورگن ہاؤسل" },
            { text: "اپنی استطاعت سے کم زندگی گزاریں اور فرق کو سرمایہ کاری کریں۔", author: "عام حکمت" }
        ],
        hi: [
            { text: "खर्च करने के बाद जो बचे उसे न बचाएं, बल्कि बचाने के बाद जो बचे उसे खर्च करें।", author: "वॉरेन बफेट" },
            { text: "अमीर लोग संपत्ति प्राप्त करते हैं। गरीब और मध्यम वर्ग देयताएं प्राप्त करते हैं जिन्हें वे संपत्ति समझते हैं।", author: "रॉबर्ट कियोसाकी" },
            { text: "धन वह है जो आप नहीं देखते।", author: "मॉर्गन हाउसेल" },
            { text: "मेरी कमाई का एक हिस्सा मेरा है रखने के लिए।", author: "बेबीलोन का सबसे अमीर आदमी" },
            { text: "आपको पहले खुद को भुगतान करना चाहिए।", author: "डेविड बाख" },
            { text: "लोगों को दिखाने के लिए पैसा खर्च करना कि आपके पास कितना पैसा है, कम पैसा रखने का सबसे तेज़ तरीका है।", author: "मॉर्गन हाउसेल" },
            { text: "अपनी क्षमता से कम जीएं और अंतर को निवेश करें।", author: "सामान्य ज्ञान" }
        ]
    };

    // Elements
    const elements = {
        salary: document.getElementById('salary'),
        fixedExpenses: document.getElementById('fixedExpenses'),
        dailyExpenses: document.getElementById('dailyExpenses'),
        debts: document.getElementById('debts'),
        savingsGoal: document.getElementById('savingsGoal'),
        calculateBtn: document.getElementById('calculateBtn'),
        dashboard: document.getElementById('dashboard'),
        savingsSuggestion: document.getElementById('savingsSuggestion'),
        safeSpend: document.getElementById('safeSpend'),
        emergencyTarget: document.getElementById('emergencyTarget'),
        assetStrategy: document.getElementById('assetStrategy'),
        wealthBar: document.getElementById('wealthBar'),
        dynamicQuote: document.getElementById('dynamicQuote'),
        headerNudge: document.getElementById('headerNudge'),
        currencySelect: document.getElementById('currencySelect'),
        languageSelect: document.getElementById('languageSelect'),
        currencySymbols: document.querySelectorAll('.currency-symbol')
    };

    // State
    let state = {
        currency: 'USD',
        locale: 'en-US',
        symbol: '$',
        language: 'en'
    };

    const currencyMap = {
        'USD': { locale: 'en-US', symbol: '$' },
        'EUR': { locale: 'de-DE', symbol: '€' },
        'GBP': { locale: 'en-GB', symbol: '£' },
        'PKR': { locale: 'ur-PK', symbol: '₨' },
        'INR': { locale: 'en-IN', symbol: '₹' },
        'AED': { locale: 'en-AE', symbol: 'د.إ' },
        'SAR': { locale: 'en-SA', symbol: '﷼' }
    };

    // Helper: Format Currency
    const formatMoney = (amount) => {
        return new Intl.NumberFormat(state.locale, {
            style: 'currency',
            currency: state.currency,
            maximumFractionDigits: 0
        }).format(amount);
    };

    // Helper: Update Symbols
    const updateSymbols = () => {
        elements.currencySymbols.forEach(el => {
            el.textContent = state.symbol;
        });
    };

    // Helper: Translate Page
    const translatePage = (lang) => {
        const trans = translations[lang];
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (trans[key]) {
                if (el.tagName === 'TITLE') {
                    el.textContent = trans[key];
                } else {
                    el.textContent = trans[key];
                }
            }
        });

        // Set RTL for Urdu
        if (lang === 'ur') {
            document.documentElement.setAttribute('dir', 'rtl');
            document.documentElement.setAttribute('lang', 'ur');
        } else {
            document.documentElement.setAttribute('dir', 'ltr');
            document.documentElement.setAttribute('lang', lang);
        }
    };

    // Persistence Logic
    const loadData = () => {
        const savedData = localStorage.getItem('hasanaData');
        if (savedData) {
            const data = JSON.parse(savedData);
            if (data.salary) elements.salary.value = data.salary;
            if (data.fixed) elements.fixedExpenses.value = data.fixed;
            if (data.daily) elements.dailyExpenses.value = data.daily;
            if (data.debts) elements.debts.value = data.debts;
            if (data.goal) elements.savingsGoal.value = data.goal;

            // Load Currency
            if (data.currency && currencyMap[data.currency]) {
                state.currency = data.currency;
                state.locale = currencyMap[data.currency].locale;
                state.symbol = currencyMap[data.currency].symbol;
                elements.currencySelect.value = state.currency;
                updateSymbols();
            }

            // Load Language
            if (data.language && translations[data.language]) {
                state.language = data.language;
                elements.languageSelect.value = state.language;
                translatePage(state.language);
            }
        }
    };

    const saveData = () => {
        const data = {
            salary: elements.salary.value,
            fixed: elements.fixedExpenses.value,
            daily: elements.dailyExpenses.value,
            debts: elements.debts.value,
            goal: elements.savingsGoal.value,
            currency: state.currency,
            language: state.language
        };
        localStorage.setItem('hasanaData', JSON.stringify(data));
    };

    // Logic: Main Calculation
    const calculateFinances = () => {
        const salary = parseFloat(elements.salary.value) || 0;
        const fixed = parseFloat(elements.fixedExpenses.value) || 0;
        const daily = parseFloat(elements.dailyExpenses.value) || 0;
        const debts = parseFloat(elements.debts.value) || 0;
        const goal = parseFloat(elements.savingsGoal.value) || 0;

        // Save data on calculation
        saveData();

        if (salary === 0) {
            alert(translations[state.language]['alert-income']);
            return;
        }

        // 1. Pay Yourself First (20% logic or higher if goals are aggressive)
        let savingsRate = 0.20;
        if (goal > salary * 6) savingsRate = 0.25; // Nudge to save more for big goals

        const payYourselfAmount = salary * savingsRate;

        // 2. Fixed Expenses & Daily Calculation
        const monthlyDaily = daily * 30;
        const totalExpenses = fixed + monthlyDaily;

        // 3. Safe to Spend (Remaining)
        let safeToSpend = salary - payYourselfAmount - totalExpenses;

        // Behavioral Course Correction
        let advice = translations[state.language]['advice-path'];
        let barWidth = "50%";
        let barColor = "#d97706"; // default amber

        if (safeToSpend < 0) {
            // Deficit - Psychological Intervention
            safeToSpend = 0;
            elements.safeSpend.style.color = "#ef4444";
            advice = translations[state.language]['advice-deficit'];
            barWidth = "10%";
            barColor = "#ef4444";
            playShakeAnimation();
        } else if (safeToSpend > (salary * 0.4)) {
            // Surplus - Nudge to Invest
            advice = translations[state.language]['advice-surplus'];
            barWidth = "90%";
            barColor = "#10b981";
        }

        // 4. Emergency Fund Logic
        // Target: 6 months of (Fixed + Daily)
        const emergencyFundTotal = totalExpenses * 6;

        // Update UI
        elements.savingsSuggestion.textContent = formatMoney(payYourselfAmount);
        elements.safeSpend.textContent = formatMoney(safeToSpend);
        elements.emergencyTarget.textContent = formatMoney(emergencyFundTotal);
        elements.assetStrategy.textContent = advice;

        elements.wealthBar.style.width = barWidth;
        elements.wealthBar.style.backgroundColor = barColor;

        // Random Quote Injection (language-aware)
        const langQuotes = quotes[state.language];
        const randomQuote = langQuotes[Math.floor(Math.random() * langQuotes.length)];
        elements.dynamicQuote.innerHTML = `"${randomQuote.text}" <br><br>— <span style="font-size:0.8em; color:var(--primary-light)">${randomQuote.author}</span>`;

        // Show Dashboard
        elements.dashboard.classList.remove('hidden');
        elements.dashboard.scrollIntoView({ behavior: 'smooth' });
    };

    // Animation helper
    const playShakeAnimation = () => {
        elements.dashboard.style.animation = 'shake 0.5s';
        setTimeout(() => {
            elements.dashboard.style.animation = '';
        }, 500);
    };

    // Add specific styles for shake animation dynamically
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        @keyframes shake {
            0% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            50% { transform: translateX(5px); }
            75% { transform: translateX(-5px); }
            100% { transform: translateX(0); }
        }
    `;
    document.head.appendChild(styleSheet);

    // Initialize
    loadData();

    // Event Listeners
    elements.calculateBtn.addEventListener('click', calculateFinances);

    elements.currencySelect.addEventListener('change', (e) => {
        const selected = e.target.value;
        if (currencyMap[selected]) {
            state.currency = selected;
            state.locale = currencyMap[selected].locale;
            state.symbol = currencyMap[selected].symbol;
            updateSymbols();
            saveData();
            // Recalculate if result is visible
            if (!elements.dashboard.classList.contains('hidden')) {
                calculateFinances();
            }
        }
    });

    elements.languageSelect.addEventListener('change', (e) => {
        const selected = e.target.value;
        if (translations[selected]) {
            state.language = selected;
            translatePage(selected);
            saveData();
            // Recalculate if result is visible to update advice text
            if (!elements.dashboard.classList.contains('hidden')) {
                calculateFinances();
            }
        }
    });

    // Add mild nudges on focus
    const inputs = document.querySelectorAll('input');
    const inputNudges = {
        salary: 'nudge-salary',
        fixedExpenses: 'nudge-fixed',
        dailyExpenses: 'nudge-daily',
        debts: 'nudge-debts'
    };

    inputs.forEach(input => {
        input.addEventListener('focus', (e) => {
            const id = e.target.id;
            if (inputNudges[id]) {
                elements.headerNudge.textContent = translations[state.language][inputNudges[id]];
                elements.headerNudge.style.borderColor = "var(--primary-light)";
            }
        });
    });
});
