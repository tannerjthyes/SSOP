import { db } from './firebase-config.js';
import { ref, push, onValue, set, off } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-database.js";

// ==========================================
// 1. DYNAMIC RECAP CAROUSEL & LEADERBOARD
// ==========================================
const recaps = [
    const recaps = [
    {
        date: "12/8/2026",
        session: 7,
        summary: "Poker night turned into BJ + Cribbage night. Brooks record fastest time to bust without rebuying might have been beat by the one and only BROOKS! Elliot needs to take Cribbage lessons. Elliot Net after 1 game of cribbage -54.",
        quote: "Skunk",
        quoteAuthor: "Everyone spectating cribbage",
        highlights: [
            "THE FELLAS HAVING A GOOD TIME",
            "Watt Playing",
            "Mau playing!",
            "Mitch Playing!"
        ],
        lowlights: [
            "Elliot’s Cribbage skills"
        ],
        notes: [
            { title: "Food", text: "Papa Johns" },
            { title: "Big action", text: "Double Double runs" },
            { title: "Quote of the night", text: "“Where is Vince”" },
            { title: "Side action", text: "Mau, owen, TT, AT ripping more BJ" }
        ],
        ledger: [
            { player: "Austin", buyIn: "20", rebuy: "-", chips: "39", total: 19.00 },
            { player: "Vince", buyIn: "0", rebuy: "-", chips: "0", total: 0 },
            { player: "Nate", buyIn: "0", rebuy: "0", chips: "0", total: 0 },
            { player: "Brooks", buyIn: "20", rebuy: "13", chips: "0", total: -33.00 },
            { player: "Watt", buyIn: "20", rebuy: "-", chips: "38", total: 18.00 },
            { player: "Tanner", buyIn: "20", rebuy: "-", chips: "17.5", total: -2.50 },
            { player: "Grant", buyIn: "0", rebuy: "-", chips: "0", total: 0 },
            { player: "Owen", buyIn: "20", rebuy: "-", chips: "17.5", total: -2.50 },
            { player: "Carter", buyIn: "0", rebuy: "-", chips: "0", total: 0 },
            { player: "Blake", buyIn: "0", rebuy: "-", chips: "0", total: 0 },
            { player: "Mitch", buyIn: "20", rebuy: "-", chips: "40", total: 20.00 },
            { player: "Mauricio", buyIn: "20", rebuy: "20", chips: "3", total: -37.00 },
            { player: "Elliot", buyIn: "20", rebuy: "-", chips: "38", total: 18.00 }
        ]
    },
    {
        date: "12/1/2026",
        session: 6,
        summary: "Some learned that you have chili w noodles. Mitch buys a house and never hangs w us anymore. Elliot never playing.",
        quote: "Brooks has your gummy kicked in yet",
        quoteAuthor: "N8",
        highlights: [
            "THE FELLAS HAVING A GOOD TIME",
            "Chili",
            "Mau playing!",
            "BZ PLAYINGGGGG"
        ],
        lowlights: [
            "Elliot’s Cribbage skills",
            "N8 giving owen influenza, they were kissing",
            "Brooks record fastest time to bust without rebuying."
        ],
        notes: [
            { title: "Food", text: "Chili w noodles" },
            { title: "Big action", text: "QUADS" },
            { title: "Quote of the night", text: "“Where is Vince”" },
        ],
        ledger: [
            { player: "Austin", buyIn: "40", rebuy: "-", chips: "70", total: 30.00 },
            { player: "Vince", buyIn: "40", rebuy: "-", chips: "50", total: 10.00 },
            { player: "Nate", buyIn: "40", rebuy: "20", chips: "0", total: -60.00 },
            { player: "Brooks", buyIn: "40", rebuy: "-", chips: "0", total: -40.00 },
            { player: "Tanner", buyIn: "40", rebuy: "-", chips: "70", total: 30.00 },
            { player: "Grant", buyIn: "0", rebuy: "-", chips: "0", total: 0 },
            { player: "Owen", buyIn: "40", rebuy: "-", chips: "40", total: 0 },
            { player: "Carter", buyIn: "40", rebuy: "-", chips: "0", total: -40.00 },
            { player: "Blake", buyIn: "40", rebuy: "-", chips: "130", total: 90.00 },
            { player: "Mauricio", buyIn: "20", rebuy: "-", chips: "0", total: -20.00 },
            { player: "Elliot", buyIn: "0", rebuy: "-", chips: "0", total: 0 }
        ]
    },
    {
        date: "11/17/2026",
        session: 5,
        summary: "FLDP ditch poker just like work responsibilities. Vincent Omernik disappeared and doesn’t like to hang out even when MG in India. Blake Zadra is still watching film and waiting to play. Grant Mullins and Tanner Thyes Cashes the winning session. Congrats to Carter Schreiber on his first winning session at sully!",
        quote: "Where is Vince",
        quoteAuthor: "Everyone",
        highlights: [
            "THE FELLAS HAVING A GOOD TIME",
            "Chicken Fajitas",
            "Watt non Irish goodbye"
        ],
        lowlights: [
            "Vince MIA",
            "FLDP Brains",
            "Elliot’s Cribbage skills",
            "BZ no play"
        ],
        notes: [
            { title: "Food", text: "Chicken Fajitas courtesy of Brooksy" },
            { title: "Big action", text: "Carter Rinsed AT w KK vs QQ" },
            { title: "Quote of the night", text: "“Where is Vince”" },
            { title: "QOTD", text: "“Odds of finding the pirate token are better than finding Mauricio working at his desk” — “Nate El Sayed” - Owen" },
            { title: "Beer rotation", text: "Thank you to Owen for bringing Brews" }
        ],
        ledger: [
            { player: "Austin", buyIn: "40", rebuy: "-", chips: "15", total: -25.00 },
            { player: "Vince", buyIn: "0", rebuy: "-", chips: "0", total: 0 },
            { player: "Nate", buyIn: "0", rebuy: "-", chips: "0", total: 0 },
            { player: "Brooks", buyIn: "40", rebuy: "-", chips: "23.75", total: -16.25 },
            { player: "Tanner", buyIn: "40", rebuy: "-", chips: "65", total: 25.00 },
            { player: "Grant", buyIn: "40", rebuy: "-", chips: "52.5", total: 12.50 },
            { player: "Owen", buyIn: "40", rebuy: "-", chips: "40", total: 0 },
            { player: "Carter", buyIn: "40", rebuy: "-", chips: "43.75", total: 3.75 },
            { player: "Elliot", buyIn: "0", rebuy: "-", chips: "0", total: 0 }
        ]
    },
    {
        date: "11/11/2026",
        session: 4,
        summary: [
            "The house was full as we had all but 1 full time member at sully way.",
            "Elliot lost 22 dollars in cribbage and he can’t count his chips. FLDP shit what is new.",
            "Carter MIA. Hates fun.",
            "Nathan failed to stay until bombs as he got bounced out. Sparty dominated. Abdul lover. This picture was taken when he still had chips.",
            "Mauricio gearing up to play with Blake next week. Instead of AWBZ coalition it will be MHVBZ coalition.",
            "Tanner will need to apply for unemployment as he keeps losing. Good thing we are blue.",
            "Owen blamed it on the dealer as being card dead all night.",
            "Grant wins again. I will pay you out this time.",
            "HANK WALTERS CASHES THE OVER ON 4.5 pieces of food as we learned Owen fed him one under the table to cash the over? Insider trading? Some say a smart play.",
            "Andrew Watt was slinging zyns around the table all night and got the dealer loopy.",
            "Brooks would vote for Netanyahu if he was building a school. CONFIRMED."
        ],
        quote: "Mail in ballots are a scam but I made EJ do it",
        quoteAuthor: "N8",
        highlights: [
            "THE FELLAS HAVING A GOOD TIME",
            "Brats burgers and mau learning how to play",
            "Watt non Irish goodbye"
        ],
        lowlights: [
            "Carter MIA",
            "Hank eating a whole row of summersausage",
            "Elliot’s Cribbage skills",
            "BZ no play"
        ],
        notes: [
            { title: "Food", text: "brats burgers cheese cookies with a side of dragonberry zyns" },
            { title: "Big action", text: "AT flopped a Straight flush and then got dealt rockets. What a good dealer" },
            { title: "Quote of the night", text: "“Mail in ballots are a scam but I made EJ do it”" },
            { title: "QOTD", text: "“where is carter” — “Carter would rather go to a comedy show than watch these clowns play poker”" },
            { title: "Beer rotation", text: "Thank you to Owen for bringing Brews" }
        ],
        ledger: [
            { player: "Austin", buyIn: "40", rebuy: "-", chips: "65.75", total: 25.75 },
            { player: "Vince", buyIn: "0", rebuy: "-", chips: "0", total: 0 },
            { player: "Nate", buyIn: "40", rebuy: "-", chips: "0", total: -40.00 },
            { player: "Brooks", buyIn: "40", rebuy: "-", chips: "69.25", total: 29.25 },
            { player: "Tanner", buyIn: "40", rebuy: "-", chips: "35.25", total: -4.75 },
            { player: "Grant", buyIn: "40", rebuy: "-", chips: "55.25", total: 15.25 },
            { player: "Owen", buyIn: "60", rebuy: "-", chips: "39.5", total: -20.50 },
            { player: "Carter", buyIn: "-", rebuy: "-", chips: "-", total: 0 },
            { player: "Elliot", buyIn: "40", rebuy: "-", chips: "35", total: -5.00 }
        ]
    },
    {
        date: "11/3/2026",
        session: 3,
        summary: "Election night and pickleball were some factors on this dark gloomy wet night at sully way. There was a consensus about the confusing questions at the end. The blue tidal wave took over as brooks doesn’t care about taxes. Blake also donated to the campaign. Mitch also asked the poll workers how so many illegals vote and he was met with an angry face. One has to wonder how many illegals voted in this election to pass the school referendum as they don’t even pay their share of taxes.",
        quote: "Put it in the drawer",
        quoteAuthor: "Kept Anonymous",
        highlights: [
            "THE FELLAS HAVING A GOOD TIME",
            "Minnie, Mitch, Carter, Huske showing up",
            "Watt non Irish goodbye"
        ],
        lowlights: [
            "Hank trying to eat pizza",
            "School referendum",
            "Blue",
            "Owen ditching the fellas",
            "BZ no play"
        ],
        notes: [
            { title: "Food", text: "dominooooossss" },
            { title: "Big action", text: "quiet night with a couple boats and lots of flushes" },
            { title: "Quote of the night", text: "“Put it in the drawer”" },
            { title: "QOTD", text: "“I voted yes because my friend told me to.”" },
            { title: "Beer rotation", text: "Thank you to Huske for bringing Brews" }
        ],
        ledger: [
            { player: "Austin", buyIn: "40", rebuy: "-", chips: "40.25", total: 0.25 },
            { player: "Vince", buyIn: "0", rebuy: "-", chips: "0", total: 0 },
            { player: "Nate", buyIn: "0", rebuy: "-", chips: "0", total: 0 },
            { player: "Brooks", buyIn: "40", rebuy: "-", chips: "30", total: -10.00 },
            { player: "Tanner", buyIn: "40", rebuy: "-", chips: "51", total: 11.00 },
            { player: "Grant", buyIn: "40", rebuy: "-", chips: "78.75", total: 38.75 },
            { player: "Owen", buyIn: "-", rebuy: "-", chips: "-", total: 0 },
            { player: "Carter", buyIn: "40", rebuy: "-", chips: "-", total: -40.00 },
            { player: "Elliot", buyIn: "-", rebuy: "-", chips: "-", total: 0 }
        ]
    },
    {
        date: "10/6/2026",
        session: 2,
        summary: "The house was packed as we set a record number of attendees. Mau and AT were grinding on the stove. The EX fldp’s were giving each other putting lessons while the current fldp’s were getting taught how to play poker. Tanner Thyes lost 60 in bombs as Brooks had the luck on his side",
        quote: "You don’t gamble to win. You gamble so you can gamble the next day.",
        quoteAuthor: "Bert Ambrose",
        highlights: [
            "THE FELLAS HAVING A GOOD TIME",
            "Minnie, Mitch, Carter, Huske showing up",
            "Watt non Irish goodbye",
            "MODELOS"
        ],
        lowlights: [
            "Hank eating an enchilada",
            "N8 Can’t count his chips right - 3 people audited",
            "Brewers",
            "Thyes boys net loser…."
        ],
        notes: [
            { title: "Food", text: "Echiladas + guac + rice – From N8. Thank you to mau for helping" },
            { title: "Big action", text: "Owen Big Winner + Lots of Bombs at the end of the night. Carter seemed to be in every pot!" },
            { title: "Quote of the night", text: "“Should I put all my polymarket winnings on the brewers” – Any guesses who????" },
            { title: "Beer rotation", text: "Thank you to Huske for bringing Brews" }
        ],
        ledger: [
            { player: "Austin", buyIn: "40", rebuy: "-", chips: "58", total: 18.00 },
            { player: "Vince", buyIn: "40", rebuy: "-", chips: "50", total: 10.00 },
            { player: "Nate", buyIn: "40", rebuy: "-", chips: "69.5", total: 29.50 },
            { player: "Brooks", buyIn: "40", rebuy: "-", chips: "53.75", total: 13.75 },
            { player: "Tanner", buyIn: "40", rebuy: "40", chips: "11", total: -69.00 },
            { player: "Grant", buyIn: "-", rebuy: "-", chips: "-", total: 0 },
            { player: "Owen", buyIn: "40", rebuy: "-", chips: "90", total: 50.00 },
            { player: "Carter", buyIn: "40", rebuy: "-", chips: "27.75", total: -12.25 },
            { player: "Elliot", buyIn: "40", rebuy: "-", chips: "0", total: -40.00 }
        ]
    },
    {
        date: "9/29/2026",
        session: 1,
        summary: "It was a cheerful night at Sully and everyone was in good spirits. Buffalo Chicken wraps were hot off the grill and ultras were flowing. Postseason baseball is here and so were a couple new faces. Some questions that were thrown out were will we ever see Mitch, Huske, or Carter. Will Blake ever play cards or want to eat with the boys?",
        quote: "The beautiful thing about poker is that everybody thinks they can play.",
        quoteAuthor: "Chris Moneymaker",
        highlights: [
            "THE FELLAS HAVING A GOOD TIME",
            "Buffalo Chicken Wraps",
            "Everyone helping Mr. Sully clean up – much appreciated"
        ],
        lowlights: [
            "IT Tickets",
            "N8 Complaining about the Thyes Mafia stealing his money",
            "Watt Irish goodbye"
        ],
        notes: [
            { title: "Food", text: "Buffalo Chicken Wraps – From Vince. Solid start to the year." },
            { title: "Big action", text: "Tanner donating to G Mully + Lots of Bombs at the end of the night." }
        ],
        ledger: [
            { player: "Austin", buyIn: "40", rebuy: "-", chips: "58.25", total: 18.25 },
            { player: "Mitch", buyIn: "-", rebuy: "-", chips: "-", total: 0 },
            { player: "Vince", buyIn: "40", rebuy: "-", chips: "-", total: -40.00 },
            { player: "Nate", buyIn: "40", rebuy: "-", chips: "-", total: -40.00 },
            { player: "Brooks", buyIn: "40", rebuy: "-", chips: "104.5", total: 64.50 },
            { player: "Blake", buyIn: "0", rebuy: "-", chips: "0", total: 0 },
            { player: "Tanner", buyIn: "40", rebuy: "-", chips: "16.5", total: -23.50 },
            { player: "Grant", buyIn: "40", rebuy: "-", chips: "90.75", total: 50.75 },
            { player: "Owen", buyIn: "40", rebuy: "60", chips: "70", total: -30.00 }
        ]
    }
];

let currentRecapIndex = 0;

const renderRecap = () => {
    const recap = recaps[currentRecapIndex];
    document.getElementById('recap-subtitle').textContent = `${recap.date} — Session ${recap.session}`;
    
    const summaryHTML = Array.isArray(recap.summary)
        ? `<ul class="space-y-2 text-gray-300">${recap.summary.map(line => `<li class="flex items-start"><span class="text-sunset mr-2">•</span><span>${line}</span></li>`).join('')}</ul>`
        : `<p class="leading-relaxed text-gray-300">${recap.summary}</p>`;

    // Build Recap Section
    document.getElementById('recap-container').innerHTML = `
        ${summaryHTML}
        
        <div class="bg-gray-950 p-4 rounded-xl border-l-4 border-sunset italic text-gray-400 font-serif">
            <span class="text-sunset text-2xl font-sans leading-none block mb-2">"</span>
            ${recap.quote} <br>
            <span class="text-sm font-sans font-bold text-gray-500 mt-2 block">— ${recap.quoteAuthor}</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div>
                <h3 class="text-neon font-bold uppercase tracking-wider text-sm mb-3 flex items-center">
                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                    Highlights
                </h3>
                <ul class="space-y-2 text-sm text-gray-300">
                    ${recap.highlights.map(h => `<li class="flex items-start"><span class="text-sunset mr-2">•</span> ${h}</li>`).join('')}
                </ul>
            </div>
            <div>
                <h3 class="text-sunset font-bold uppercase tracking-wider text-sm mb-3 flex items-center">
                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    Lowlights
                </h3>
                <ul class="space-y-2 text-sm text-gray-300">
                    ${recap.lowlights.map(l => `<li class="flex items-start"><span class="text-sunset mr-2">•</span> ${l}</li>`).join('')}
                </ul>
            </div>
        </div>

        <div class="mt-4 bg-gray-950/50 p-4 rounded-xl border border-gray-800">
            <h3 class="text-white font-bold mb-2">Notes 📝</h3>
            ${recap.notes.map(n => `<p class="text-sm mb-1"><strong class="text-gray-400">${n.title}:</strong> ${n.text}</p>`).join('')}
        </div>
    `;

    // Rebuild Dynamic Weekly Leaderboard
    document.getElementById('leaderboard-title').innerHTML = `
        <svg class="w-5 h-5 mr-2 text-neon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
        Session ${recap.session} Leaderboard
    `;
    
    document.getElementById('weekly-leaderboard-body').innerHTML = recap.ledger.map(row => {
        let totalDisplay = "$-";
        let totalClass = "text-gray-500";
        if (row.total > 0) {
            totalDisplay = `$${row.total.toFixed(2)}`;
            totalClass = "text-neon";
        } else if (row.total < 0) {
            totalDisplay = `$(${Math.abs(row.total).toFixed(2)})`;
            totalClass = "text-sunset";
        }

        return `
            <tr class="hover:bg-gray-800/50 transition-colors">
                <td class="px-4 py-3 font-semibold text-white">${row.player}</td>
                <td class="px-4 py-3 text-center ${row.buyIn === '-' ? 'text-gray-500' : 'text-gray-400'}">${row.buyIn}</td>
                <td class="px-4 py-3 text-center text-gray-500">${row.rebuy}</td>
                <td class="px-4 py-3 text-center ${row.chips === '-' ? 'text-gray-500' : 'text-gray-400'}">${row.chips}</td>
                <td class="px-4 py-3 text-right font-mono ${totalClass} font-bold">${totalDisplay}</td>
            </tr>
        `;
    }).join('');

    // Synchronize the Live RSVP dropdown to match this specific Session
    const weekSelect = document.getElementById('rsvp-week-select');
    if (weekSelect && weekSelect.options.length > 0) {
        const targetSessionId = `session-${recap.session}`;
        if (weekSelect.value !== targetSessionId && weekSelect.querySelector(`option[value="${targetSessionId}"]`)) {
            weekSelect.value = targetSessionId;
            weekSelect.dispatchEvent(new Event('change'));
        }
    }

    // Carousel buttons toggle state
    document.getElementById('prev-recap').disabled = currentRecapIndex === recaps.length - 1;
    document.getElementById('next-recap').disabled = currentRecapIndex === 0;
};

document.getElementById('prev-recap').addEventListener('click', () => {
    if (currentRecapIndex < recaps.length - 1) { currentRecapIndex++; renderRecap(); }
});

document.getElementById('next-recap').addEventListener('click', () => {
    if (currentRecapIndex > 0) { currentRecapIndex--; renderRecap(); }
});


// ==========================================
// 2. AUTOMATED FOOD ORDER
// ==========================================
const renderFoodOrder = () => {
    const currentOrder = ["Mau", "G Mully", "Vince", "N8", "Watt", "Owen", "Brooks", "Thyes"];

    document.getElementById('food-order-list').innerHTML = `
        <li class="flex justify-between items-center p-3 hover:bg-gray-800/30">
            <span class="text-gray-400 font-mono uppercase text-xs">Next week</span>
            <span class="font-bold text-white bg-sunset/20 text-sunset px-2 py-0.5 rounded">${currentOrder[0]}</span>
        </li>
        <li class="flex justify-between items-center p-3 hover:bg-gray-800/30">
            <span class="text-gray-400 font-mono uppercase text-xs">On Deck</span>
            <span class="font-bold text-white">${currentOrder[1]}</span>
        </li>
        <li class="flex justify-between items-center p-3 hover:bg-gray-800/30 border-b-2 border-b-gray-700">
            <span class="text-gray-400 font-mono uppercase text-xs">In the HOLE</span>
            <span class="font-bold text-white">${currentOrder[2]}</span>
        </li>
        ${[3, 4, 5, 6, 7].map(i => `
        <li class="flex justify-between items-center p-3 hover:bg-gray-800/30">
            <span class="text-gray-500 font-mono w-6 text-center">${i + 1}</span>
            <span class="text-gray-300">${currentOrder[i]}</span>
        </li>`).join('')}
    `;
};


// ==========================================
// 3. LIVE RSVP TRACKER
// ==========================================
const initRSVP = () => {
    const rsvpList = document.getElementById('rsvp-list');
    const weekSelect = document.getElementById('rsvp-week-select');
    
    const roster = [
        "Austin", "Blake", "Brooks", "Carter", "Elliot", "Grant", 
        "Mau", "Mitch", "N8", "Owen", "Tanner", "Vince", "Watt"
    ];

    const sessions = [
        { id: "session-8", label: "Session 8 (12/15)" },
        { id: "session-7", label: "Session 7 (12/08)" },
        { id: "session-6", label: "Session 6 (12/01)" },
        { id: "session-5", label: "Session 5 (11/17)" },
        { id: "session-4", label: "Session 4 (11/11)" },
        { id: "session-3", label: "Session 3 (11/03)" },
        { id: "session-2", label: "Session 2 (10/06)" },
        { id: "session-1", label: "Session 1 (09/29)" }
    ];

    weekSelect.innerHTML = sessions.map(s => `
        <option value="${s.id}">${s.label}</option>
    `).join('');

    let currentWeekId = sessions[1].id;
    let currentWeekRef = null;

    const renderRosterDOM = () => {
        rsvpList.innerHTML = roster.map(player => `
            <li class="flex justify-between items-center p-3 hover:bg-gray-800/30">
                <span class="font-bold text-gray-300 w-1/3">${player}</span>
                <div class="flex space-x-1 w-2/3 justify-end">
                    <button data-player="${player}" data-status="yes" class="rsvp-btn px-3 py-1 rounded text-xs font-bold border border-gray-700 text-gray-500 hover:border-neon hover:text-neon transition-colors">In</button>
                    <button data-player="${player}" data-status="pending" class="rsvp-btn px-3 py-1 rounded text-xs font-bold border border-gray-700 text-gray-500 hover:border-gray-300 hover:text-gray-300 transition-colors">?</button>
                    <button data-player="${player}" data-status="no" class="rsvp-btn px-3 py-1 rounded text-xs font-bold border border-gray-700 text-gray-500 hover:border-sunset hover:text-sunset transition-colors">Out</button>
                </div>
            </li>
        `).join('');
    };

    const bindWeekListener = (weekId) => {
        if (currentWeekRef) off(currentWeekRef);
        
        renderRosterDOM();
        currentWeekRef = ref(db, `rsvp/${weekId}`);

        onValue(currentWeekRef, (snapshot) => {
            const data = snapshot.val() || {};
            
            roster.forEach(player => {
                const status = data[player] || 'pending';
                const btnQuery = rsvpList.querySelector(`button[data-player="${player}"]`);
                if (!btnQuery) return;
                
                const row = btnQuery.closest('li');
                row.querySelectorAll('.rsvp-btn').forEach(btn => {
                    btn.className = "rsvp-btn px-3 py-1 rounded text-xs font-bold border border-gray-700 text-gray-500 hover:opacity-80 transition-colors";
                });
                
                const activeBtn = row.querySelector(`button[data-status="${status}"]`);
                if (status === 'yes') activeBtn.className = "rsvp-btn px-3 py-1 rounded text-xs font-bold bg-neon/20 border border-neon text-neon";
                else if (status === 'no') activeBtn.className = "rsvp-btn px-3 py-1 rounded text-xs font-bold bg-sunset/20 border border-sunset text-sunset";
                else activeBtn.className = "rsvp-btn px-3 py-1 rounded text-xs font-bold bg-gray-700 border border-gray-500 text-white";
            });
        });
    };

    weekSelect.addEventListener('change', (e) => {
        currentWeekId = e.target.value;
        bindWeekListener(currentWeekId);
    });

    rsvpList.addEventListener('click', (e) => {
        if (e.target.classList.contains('rsvp-btn')) {
            set(ref(db, `rsvp/${currentWeekId}/${e.target.dataset.player}`), e.target.dataset.status);
        }
    });

    bindWeekListener(currentWeekId);
};

// ==========================================
// 4. ADVANCED CHARTING (BAR & TREND FILTER)
// ==========================================
const initChart = () => {
    let seasonChartInstance = null;
    let currentChartType = 'bar';
    const ctx = document.getElementById('seasonChart').getContext('2d');
    const filterSelect = document.getElementById('chart-player-filter');
    
    const players = ['Austin', 'Vince', 'Nate', 'Brooks', 'Watt', 'Tanner', 'Grant', 'Owen', 'Carter', 'Blake', 'Mitch', 'Mauricio', 'Elliot'];
    const currentScores = [86.25, -20.00, -110.50, 8.25, 18.00, -33.75, 117.25, -3.00, -88.50, 90.00, 20.00, -57.00, -27.00];

    filterSelect.innerHTML = '<option value="all">All Players</option>';
    players.forEach(player => {
        const opt = document.createElement('option');
        opt.value = player;
        opt.textContent = player;
        filterSelect.appendChild(opt);
    });

    const historyData = {
        'Austin':   [0, 18.25, 36.25, 36.50, 62.25, 37.25, 67.25, 86.25],
        'Vince':    [0, -40.00, -30.00, -30.00, -30.00, -30.00, -20.00, -20.00],
        'Nate':     [0, -40.00, -10.50, -10.50, -50.50, -50.50, -110.50, -110.50],
        'Brooks':   [0, 64.50, 78.25, 68.25, 97.50, 81.25, 41.25, 8.25],
        'Watt':     [0, 0.00, 0.00, 0.00, 0.00, 0.00, 0.00, 18.00],
        'Tanner':   [0, -23.50, -92.50, -81.50, -86.25, -61.25, -31.25, -33.75],
        'Grant':    [0, 50.75, 50.75, 89.50, 104.75, 117.25, 117.25, 117.25],
        'Owen':     [0, -30.00, 20.00, 20.00, -0.50, -0.50, -0.50, -3.00],
        'Carter':   [0, 0.00, -12.25, -52.25, -52.25, -48.50, -88.50, -88.50],
        'Blake':    [0, 0.00, 0.00, 0.00, 0.00, 0.00, 90.00, 90.00],
        'Mitch':    [0, 0.00, 0.00, 0.00, 0.00, 0.00, 0.00, 20.00],
        'Mauricio': [0, 0.00, 0.00, 0.00, 0.00, 0.00, -20.00, -57.00],
        'Elliot':   [0, 0.00, -40.00, -40.00, -45.00, -45.00, -45.00, -27.00]
    };
    
    const lineColors = ['#39ff14', '#00e5ff', '#ff00ff', '#ffea00', '#a3e635', '#ff4e00', '#9d00ff', '#ff8c00', '#00ff7f', '#38bdf8', '#c084fc', '#f43f5e', '#ff1493'];

    const renderChart = () => {
        if (seasonChartInstance) seasonChartInstance.destroy();

        if (currentChartType === 'bar') {
            filterSelect.classList.add('hidden');
            
            const bgColors = currentScores.map(s => s >= 0 ? 'rgba(57, 255, 20, 0.7)' : 'rgba(255, 78, 0, 0.7)');
            const bdColors = currentScores.map(s => s >= 0 ? 'rgba(57, 255, 20, 1)' : 'rgba(255, 78, 0, 1)');

            seasonChartInstance = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: players,
                    datasets: [{ label: 'Season Total ($)', data: currentScores, backgroundColor: bgColors, borderColor: bdColors, borderWidth: 1, borderRadius: 4 }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: { callbacks: { label: (ctx) => ctx.raw < 0 ? `-$${Math.abs(ctx.raw).toFixed(2)}` : `$${ctx.raw.toFixed(2)}` } }
                    },
                    scales: {
                        y: { grid: { color: 'rgba(255, 255, 255, 0.1)' }, ticks: { color: '#9ca3af', font: { family: "'JetBrains Mono', monospace" } } },
                        x: { grid: { display: false }, ticks: { color: '#9ca3af' } }
                    }
                }
            });
        } else {
            filterSelect.classList.remove('hidden');
            const selectedPlayer = filterSelect.value;
            
            const lineDatasets = players
                .map((player, index) => ({
                    label: player,
                    data: historyData[player],
                    borderColor: lineColors[index],
                    backgroundColor: lineColors[index],
                    borderWidth: 2,
                    tension: 0.1,
                    pointRadius: 4,
                }))
                .filter(dataset => selectedPlayer === 'all' || dataset.label === selectedPlayer);

            seasonChartInstance = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['Start', 'Session 1', 'Session 2', 'Session 3', 'Session 4', 'Session 5', 'Session 6', 'Session 7'],
                    datasets: lineDatasets
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { 
                            display: true, 
                            position: 'right', 
                            labels: { color: '#9ca3af', boxWidth: 10, font: {size: 10, family: "'JetBrains Mono', monospace"} }
                        },
                        tooltip: { callbacks: { label: (ctx) => `${ctx.dataset.label}: ${ctx.raw < 0 ? `-$${Math.abs(ctx.raw).toFixed(2)}` : `$${ctx.raw.toFixed(2)}`}` } }
                    },
                    scales: {
                        y: { grid: { color: 'rgba(255, 255, 255, 0.1)' }, ticks: { color: '#9ca3af', font: { family: "'JetBrains Mono', monospace" } } },
                        x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#9ca3af' } }
                    }
                }
            });
        }
    };

    renderChart();

    filterSelect.addEventListener('change', () => {
        if (currentChartType === 'line') renderChart();
    });

    document.getElementById('chart-toggle-bar').addEventListener('click', (e) => {
        if (currentChartType === 'bar') return;
        currentChartType = 'bar';
        
        e.target.classList.replace('text-gray-500', 'text-white');
        e.target.classList.add('bg-sunset');
        
        const lineBtn = document.getElementById('chart-toggle-line');
        lineBtn.classList.remove('bg-sunset', 'text-white');
        lineBtn.classList.add('text-gray-500');
        
        renderChart();
    });

    document.getElementById('chart-toggle-line').addEventListener('click', (e) => {
        if (currentChartType === 'line') return;
        currentChartType = 'line';
        
        e.target.classList.replace('text-gray-500', 'text-white');
        e.target.classList.add('bg-sunset');
        
        const barBtn = document.getElementById('chart-toggle-bar');
        barBtn.classList.remove('bg-sunset', 'text-white');
        barBtn.classList.add('text-gray-500');
        
        renderChart();
    });
};


// ==========================================
// 5. BULLETPROOF & SORTED CHAT LOGIC
// ==========================================
const initChat = () => {
    const chatForm = document.getElementById('chat-form');
    const chatUsername = document.getElementById('chat-username');
    const chatMessage = document.getElementById('chat-message');
    const chatMessagesDiv = document.getElementById('chat-messages');
    const submitBtn = document.getElementById('chat-submit-btn');
    
    const escapeHTML = str => { const div = document.createElement('div'); div.textContent = str; return div.innerHTML; };
    
    const savedName = localStorage.getItem('ssop_username');
    if (savedName) chatUsername.value = savedName;
    chatUsername.addEventListener('change', e => localStorage.setItem('ssop_username', e.target.value.trim()));

    const messagesRef = ref(db, 'messages');
    
    onValue(messagesRef, (snapshot) => {
        chatMessagesDiv.innerHTML = '';
        const msgs = [];
        
        snapshot.forEach((child) => {
            const val = child.val();
            if (val && typeof val === 'object' && val.text) {
                msgs.push(val);
            }
        });

        msgs.sort((a, b) => (Number(a.timestamp) || 0) - (Number(b.timestamp) || 0));

        if (msgs.length === 0) {
            chatMessagesDiv.innerHTML = '<div class="text-center text-gray-500 text-sm mt-4 italic">No chat history yet. Send the first message!</div>';
            return;
        }

        msgs.forEach(msg => {
            const safeUsername = msg.username ? String(msg.username) : "Anonymous";
            const safeText = String(msg.text);
            
            const currentInputName = chatUsername.value ? chatUsername.value.trim() : "";
            const isMe = currentInputName !== "" && safeUsername.toLowerCase() === currentInputName.toLowerCase();
            
            const msgDiv = document.createElement('div');
            msgDiv.className = `flex flex-col ${isMe ? 'items-end' : 'items-start'} mb-3`;
            const bubbleClass = isMe ? 'bg-sunset/20 border border-sunset/30 text-white rounded-tl-xl rounded-tr-xl rounded-bl-xl' : 'bg-gray-800 border border-gray-700 text-gray-200 rounded-tl-xl rounded-tr-xl rounded-br-xl';
            const nameColor = isMe ? 'text-sunset' : 'text-neon';
            
            let timeStr = "";
            try {
                const ts = Number(msg.timestamp); 
                if (!isNaN(ts) && ts > 0) {
                    timeStr = new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                }
            } catch (e) {
                timeStr = ""; 
            }
            
            msgDiv.innerHTML = `
                <div class="flex items-baseline space-x-2 mb-1 px-1">
                    <span class="text-xs font-bold ${nameColor}">${escapeHTML(safeUsername)}</span>
                    <span class="text-[10px] text-gray-500">${timeStr}</span>
                </div>
                <div class="px-3 py-2 max-w-[85%] text-sm shadow-sm ${bubbleClass} break-words">
                    ${escapeHTML(safeText)}
                </div>
            `;
            chatMessagesDiv.appendChild(msgDiv);
        });
        chatMessagesDiv.scrollTop = chatMessagesDiv.scrollHeight;
    });

    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const username = chatUsername.value.trim();
        const text = chatMessage.value.trim();
        
        if (username && text) {
            const originalText = submitBtn.innerText;
            submitBtn.innerText = '...';
            submitBtn.disabled = true;

            push(messagesRef, { username, text, timestamp: Date.now() })
                .then(() => {
                    chatMessage.value = '';
                    chatMessage.focus();
                })
                .catch((error) => {
                    alert("Message failed to send! \nError: " + error.message);
                })
                .finally(() => {
                    submitBtn.innerText = originalText;
                    submitBtn.disabled = false;
                });
        }
    });
};

// Initialize components
document.addEventListener('DOMContentLoaded', () => {
    initRSVP();
    renderRecap();
    renderFoodOrder();
    initChart();
    initChat();
});
