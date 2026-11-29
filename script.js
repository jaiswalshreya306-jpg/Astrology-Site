
const zodiacDetails = [
    {
        name: "Aries", symbol: "♈", dates: "Mar 21 – Apr 19",
        element: "Fire", color: "Red", luckyNumber: 9,
        description: "Aries is traditionally associated with courage, confidence and enthusiasm. They enjoy challenges and new beginnings.",
        message: "Today is a lovely opportunity to take initiative and explore something new."
    },
    {
        name: "Taurus", symbol: "♉", dates: "Apr 20 – May 20",
        element: "Earth", color: "Green", luckyNumber: 6,
        description: "Taurus is associated with patience, reliability and appreciation for comfort and beauty.",
        message: "Take things at your own pace. Small, steady steps can bring meaningful progress."
    },
    {
        name: "Gemini", symbol: "♊", dates: "May 21 – Jun 20",
        element: "Air", color: "Yellow", luckyNumber: 5,
        description: "Gemini is traditionally curious, expressive and adaptable, with a love for learning and communication.",
        message: "Stay curious today. A fresh idea or conversation may inspire you."
    },
    {
        name: "Cancer", symbol: "♋", dates: "Jun 21 – Jul 22",
        element: "Water", color: "Silver", luckyNumber: 2,
        description: "Cancer is associated with kindness, intuition and a strong appreciation for home and close connections.",
        message: "Make time for the people and activities that bring you comfort."
    },
    {
        name: "Leo", symbol: "♌", dates: "Jul 23 – Aug 22",
        element: "Fire", color: "Gold", luckyNumber: 1,
        description: "Leo is traditionally associated with creativity, warmth, confidence and a love for self-expression.",
        message: "Let your creativity shine. Be proud of the effort you put into your goals."
    },
    {
        name: "Virgo", symbol: "♍", dates: "Aug 23 – Sep 22",
        element: "Earth", color: "Olive", luckyNumber: 5,
        description: "Virgo is associated with careful thinking, practicality, organization and attention to detail.",
        message: "A little organization can make your day feel calmer and more productive."
    },
    {
        name: "Libra", symbol: "♎", dates: "Sep 23 – Oct 22",
        element: "Air", color: "Pink", luckyNumber: 6,
        description: "Libra is traditionally associated with harmony, fairness, creativity and an appreciation for beauty.",
        message: "Look for balance in your day and make space for something you enjoy."
    },
    {
        name: "Scorpio", symbol: "♏", dates: "Oct 23 – Nov 21",
        element: "Water", color: "Maroon", luckyNumber: 8,
        description: "Scorpio is associated with determination, curiosity, focus and emotional depth.",
        message: "Give yourself time to understand your ideas before making a decision."
    },
    {
        name: "Sagittarius", symbol: "♐", dates: "Nov 22 – Dec 21",
        element: "Fire", color: "Purple", luckyNumber: 3,
        description: "Sagittarius is traditionally adventurous, optimistic and interested in discovering new perspectives.",
        message: "Try something different today. New experiences can bring fresh inspiration."
    },
    {
        name: "Capricorn", symbol: "♑", dates: "Dec 22 – Jan 19",
        element: "Earth", color: "Brown", luckyNumber: 4,
        description: "Capricorn is associated with discipline, ambition, patience and a practical approach to goals.",
        message: "Focus on one important task and appreciate the progress you make."
    },
    {
        name: "Aquarius", symbol: "♒", dates: "Jan 20 – Feb 18",
        element: "Air", color: "Blue", luckyNumber: 7,
        description: "Aquarius is traditionally associated with originality, independence and imaginative thinking.",
        message: "Your unique perspective matters. Give yourself room to think creatively."
    },
    {
        name: "Pisces", symbol: "♓", dates: "Feb 19 – Mar 20",
        element: "Water", color: "Sea Green", luckyNumber: 3,
        description: "Pisces is associated with imagination, compassion, creativity and sensitivity.",
        message: "Make a little time for creativity and activities that help you relax."
    }
];

const zodiacGrid = document.getElementById("zodiacGrid");
const horoscopeSign = document.getElementById("horoscopeSign");
const signOne = document.getElementById("signOne");
const signTwo = document.getElementById("signTwo");

// Get zodiac sign from date of birth
function getZodiacSign(day, month) {
    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return zodiacDetails[0];
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return zodiacDetails[1];
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return zodiacDetails[2];
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return zodiacDetails[3];
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return zodiacDetails[4];
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return zodiacDetails[5];
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return zodiacDetails[6];
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return zodiacDetails[7];
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return zodiacDetails[8];
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return zodiacDetails[9];
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return zodiacDetails[10];
    return zodiacDetails[11];
}

// Fill zodiac dropdowns
function fillDropdown(selectElement) {
    zodiacDetails.forEach((sign, index) => {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = `${sign.symbol} ${sign.name}`;
        selectElement.appendChild(option);
    });
}

// Create zodiac cards
function createZodiacCards() {
    zodiacGrid.innerHTML = zodiacDetails.map(sign => `
        <div class="zodiac-card">
            <span class="symbol">${sign.symbol}</span>
            <h3>${sign.name}</h3>
            <p>${sign.dates}</p>
            <p>${sign.element} Element</p>
        </div>
    `).join("");
}

// Birth details form
document.getElementById("astroForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const surname = document.getElementById("surname").value.trim();
    const day = Number(document.getElementById("day").value);
    const month = Number(document.getElementById("month").value);
    const year = Number(document.getElementById("year").value);

    const result = document.getElementById("result");

    if (!name || !day || !month || !year) {
        showError(result, "Please fill in all required details.");
        return;
    }

    const birthDate = new Date(year, month - 1, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (
        birthDate.getFullYear() !== year ||
        birthDate.getMonth() !== month - 1 ||
        birthDate.getDate() !== day ||
        birthDate > today ||
        year < 1900
    ) {
        showError(result, "Please enter a valid date of birth.");
        return;
    }

    const sign = getZodiacSign(day, month);
    const fullName = `${name} ${surname}`.trim();

    renderReading(fullName, sign, birthDate);
});

function showError(container, message) {
    container.innerHTML = `<p class="error-msg">${message}</p>`;
}

function renderReading(name, sign, birthDate) {
    const age = calculateAge(birthDate);
    const lifePath = calculateLifePath(birthDate);
    const result = document.getElementById("result");

    result.innerHTML = `
        <div class="result-header">
            <span class="result-label">✦ YOUR PERSONAL READING</span>
            <span class="result-label">HELLO, ${escapeHTML(name)}</span>
        </div>

        <div class="zodiac-badge">
            <span class="zodiac-symbol">${sign.symbol}</span>
            <div>
                <h3>${sign.name}</h3>
                <span class="zodiac-date">${sign.dates}</span>
            </div>
        </div>

        <h3 class="card-title">Your Personality</h3>
        <p class="zodiac-description">${sign.description}</p>

        <h3 class="card-title">Your Cosmic Details</h3>
        <div class="stats-grid">
            <div class="stat-box">
                <small>ELEMENT</small>
                <strong>${sign.element}</strong>
            </div>
            <div class="stat-box">
                <small>LUCKY COLOUR</small>
                <strong>${sign.color}</strong>
            </div>
            <div class="stat-box">
                <small>LUCKY NUMBER</small>
                <strong>${sign.luckyNumber}</strong>
            </div>
            <div class="stat-box">
                <small>AGE</small>
                <strong>${age} years</strong>
            </div>
            <div class="stat-box">
                <small>LIFE PATH NUMBER</small>
                <strong>${lifePath}</strong>
            </div>
            <div class="stat-box">
                <small>SYMBOL</small>
                <strong>${sign.symbol} ${sign.name}</strong>
            </div>
        </div>

        <h3 class="card-title">A Message For You ✨</h3>
        <p class="message-text">${sign.message}</p>

        <div class="action-buttons">
            <button class="secondary-btn" id="copyBtn">Copy Reading</button>
            <button class="secondary-btn" id="newReadingBtn">New Reading</button>
        </div>

        <p class="disclaimer">Astrology and numerology are for entertainment and self-reflection, not scientific predictions.</p>
    `;

    document.getElementById("copyBtn").addEventListener("click", () => {
        const text = `My Astrology Reading
Name: ${name}
Zodiac: ${sign.name}
Element: ${sign.element}
Lucky Colour: ${sign.color}
Lucky Number: ${sign.luckyNumber}
Life Path Number: ${lifePath}

${sign.description}

${sign.message}`;

        copyText(text);
    });

    document.getElementById("newReadingBtn").addEventListener("click", () => {
        document.getElementById("astroForm").reset();
        result.innerHTML = `
            <div class="empty-symbol">✧</div>
            <h3>Your cosmic story starts here</h3>
            <p>Fill in your birth details and your zodiac reading will appear here.</p>
        `;
    });
}

function calculateAge(date) {
    const today = new Date();
    let age = today.getFullYear() - date.getFullYear();

    const birthdayNotReached =
        today.getMonth() < date.getMonth() ||
        (today.getMonth() === date.getMonth() &&
         today.getDate() < date.getDate());

    if (birthdayNotReached) age--;

    return age;
}

function calculateLifePath(date) {
    const digits = `${date.getDate()}${date.getMonth() + 1}${date.getFullYear()}`;
    let sum = digits.split("").reduce((total, digit) => total + Number(digit), 0);

    while (sum > 9 && sum !== 11 && sum !== 22 && sum !== 33) {
        sum = String(sum).split("").reduce((total, digit) => total + Number(digit), 0);
    }

    return sum;
}

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// Copy reading
function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text)
            .then(() => alert("Reading copied successfully! ✨"))
            .catch(() => alert("Unable to copy. Please try again."));
    } else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();

        try {
            document.execCommand("copy");
            alert("Reading copied successfully! ✨");
        } catch {
            alert("Unable to copy. Please try again.");
        }

        textarea.remove();
    }
}

// Daily horoscope
document.getElementById("horoscopeBtn").addEventListener("click", function() {
    const index = Number(horoscopeSign.value);
    const sign = zodiacDetails[index];

    document.getElementById("horoscopeResult").innerHTML = `
        <h3>${sign.symbol} ${sign.name} Horoscope</h3>
        <p>${sign.message}</p>
        <p><strong>Lucky colour:</strong> ${sign.color}</p>
        <p><strong>Lucky number:</strong> ${sign.luckyNumber}</p>
    `;
});

// Zodiac compatibility
document.getElementById("compatBtn").addEventListener("click", function() {
    const first = zodiacDetails[Number(signOne.value)];
    const second = zodiacDetails[Number(signTwo.value)];

    const elementMatches = {
        Fire: ["Air"],
        Air: ["Fire"],
        Earth: ["Water"],
        Water: ["Earth"]
    };

    let message;

    if (first.name === second.name) {
        message = "You share the same zodiac sign! This can be a fun way to explore similar traditional zodiac traits.";
    } else if (first.element === second.element) {
        message = "Both signs share the same element. In astrology, this pairing is often associated with understanding and shared interests.";
    } else if (elementMatches[first.element].includes(second.element)) {
        message = "These elements are traditionally considered complementary. Your pairing makes an interesting cosmic combination!";
    } else {
        message = "Different elements can bring different perspectives. Every connection has its own unique qualities!";
    }

    document.getElementById("compatResult").innerHTML = `
        <span>${first.symbol} ♡ ${second.symbol}</span>
        <h3>${first.name} & ${second.name}</h3>
        <p>${message}</p>
    `;
});

// Initialize website
createZodiacCards();
fillDropdown(horoscopeSign);
fillDropdown(signOne);
fillDropdown(signTwo);
