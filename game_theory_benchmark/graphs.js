/* English labels for the eight reviewed paper graphs. refs = PDF page.passage. */
const relationWords = {"CHOOSES":"chooses","RECEIVES":"observes","ENDOWED":"knows","EXCLUDES":"cannot see","AFFECTS":"affects","REQUIRES":"needs","PAYOFF":"payoff","PRECEDES":"before","LAW":"rule"};
const examples = {
 "ferry": {
  "title": "Ferry escort",
  "author": "Fang, Jiang & Tambe (2013)",
  "question": "Which ferry and time does the attacker choose?",
  "scope": "One patrol boat. The defender first sets the probability of each patrol plan.",
  "guide": "The attacker sees the timetable and the probabilities. The paper does not give them the route actually drawn for that trip.",
  "url": "https://www.jair.org/index.php/jair/article/download/10846/25884",
  "nodes": [
   "Defender",
   "Commit to a patrol mix",
   "Ferry and time",
   "Attacker",
   "Patrol probabilities",
   "Ferry timetable",
   "Reward for success",
   "Uq(t) = Uq(Sq(t), t), piecewise linear",
   "Protection probability",
   "Expected payoff",
   "(1 − C₁ω) × Uq(t)",
   "Reward on success, zero otherwise",
   "Loss on success, zero otherwise"
  ],
  "actor": 3,
  "cut": 2,
  "edges": [
   {
    "num": 1,
    "s": 0,
    "r": "CHOOSES",
    "o": 1,
    "when": "pre",
    "refs": [
     "5.8",
     "5.10",
     "5.13"
    ],
    "status": "yes"
   },
   {
    "num": 2,
    "s": 1,
    "r": "PRECEDES",
    "o": 2,
    "when": "pre",
    "refs": [
     "5.8",
     "5.14"
    ],
    "status": "yes"
   },
   {
    "num": 3,
    "s": 3,
    "r": "RECEIVES",
    "o": 4,
    "when": "pre",
    "refs": [
     "1.15",
     "5.13",
     "5.14"
    ],
    "status": "yes"
   },
   {
    "num": 4,
    "s": 3,
    "r": "RECEIVES",
    "o": 5,
    "when": "pre",
    "refs": [
     "5.14"
    ],
    "status": "yes"
   },
   {
    "num": 5,
    "s": 3,
    "r": "ENDOWED",
    "o": 6,
    "when": "pre",
    "refs": [
     "5.17",
     "5.18"
    ],
    "status": "qualify"
   },
   {
    "num": 6,
    "s": 3,
    "r": "CHOOSES",
    "o": 2,
    "when": "at",
    "refs": [
     "2.5",
     "5.14",
     "5.15",
     "6.9"
    ],
    "status": "yes"
   },
   {
    "num": 7,
    "s": 5,
    "r": "AFFECTS",
    "o": 6,
    "when": "pre",
    "refs": [
     "5.17",
     "5.20"
    ],
    "status": "yes"
   },
   {
    "num": 8,
    "s": 6,
    "r": "LAW",
    "o": 7,
    "when": "pre",
    "refs": [
     "5.20",
     "5.21"
    ],
    "status": "yes"
   },
   {
    "num": 9,
    "s": 4,
    "r": "AFFECTS",
    "o": 8,
    "when": "pre",
    "refs": [
     "5.13",
     "6.3"
    ],
    "status": "yes"
   },
   {
    "num": 10,
    "s": 9,
    "r": "REQUIRES",
    "o": 8,
    "when": "at",
    "refs": [
     "6.3",
     "6.5"
    ],
    "status": "yes"
   },
   {
    "num": 11,
    "s": 9,
    "r": "REQUIRES",
    "o": 6,
    "when": "at",
    "refs": [
     "6.3"
    ],
    "status": "yes"
   },
   {
    "num": 12,
    "s": 9,
    "r": "LAW",
    "o": 10,
    "when": "at",
    "refs": [
     "5.6",
     "6.3"
    ],
    "status": "yes"
   },
   {
    "num": 13,
    "s": 9,
    "r": "AFFECTS",
    "o": 2,
    "when": "at",
    "refs": [
     "1.15",
     "6.7"
    ],
    "status": "yes"
   },
   {
    "num": 14,
    "s": 3,
    "r": "PAYOFF",
    "o": 11,
    "when": "post",
    "refs": [
     "5.17",
     "5.20"
    ],
    "status": "yes"
   },
   {
    "num": 15,
    "s": 0,
    "r": "PAYOFF",
    "o": 12,
    "when": "post",
    "refs": [
     "5.16",
     "5.17",
     "5.20"
    ],
    "status": "yes"
   }
  ],
  "note": "The paper calls the reward function “known” without saying who knows it at this point. The formula stays in the graph. The claim about the attacker’s knowledge stays out.",
  "layout": {
   "w": 738,
   "h": 470,
   "boxes": [
    [
     0,
     43,
     48,
     86,
     41,
     [
      "Defender"
     ]
    ],
    [
     1,
     248,
     99,
     105,
     52,
     [
      "Commit to a",
      "patrol mix"
     ]
    ],
    [
     2,
     468,
     162,
     121,
     41,
     [
      "Ferry and time"
     ]
    ],
    [
     3,
     43,
     260,
     80,
     41,
     [
      "Attacker"
     ]
    ],
    [
     4,
     248,
     444,
     105,
     52,
     [
      "Patrol",
      "probabilities"
     ]
    ],
    [
     5,
     248,
     377,
     125,
     41,
     [
      "Ferry timetable"
     ]
    ],
    [
     6,
     468,
     347,
     98,
     52,
     [
      "Reward for",
      "success"
     ]
    ],
    [
     7,
     669,
     347,
     136,
     70,
     [
      "Uq(t) = Uq(Sq(t),",
      "t), piecewise",
      "linear"
     ]
    ],
    [
     8,
     468,
     434,
     93,
     52,
     [
      "Protection",
      "probability"
     ]
    ],
    [
     9,
     248,
     315,
     132,
     41,
     [
      "Expected payoff"
     ]
    ],
    [
     10,
     468,
     273,
     145,
     41,
     [
      "(1 − C₁ω) × Uq(t)"
     ]
    ],
    [
     11,
     248,
     239,
     116,
     70,
     [
      "Reward on",
      "success, zero",
      "otherwise"
     ]
    ],
    [
     12,
     248,
     26,
     140,
     52,
     [
      "Loss on success,",
      "zero otherwise"
     ]
    ]
   ],
   "edges": [
    [
     1,
     132,
     55,
     "M87,59C116,66 154,76 187,84",
     "187,81 194,86 186,86"
    ],
    [
     2,
     356,
     117,
     "M301,114C330,122 367,133 399,142",
     "399,140 405,144 397,145"
    ],
    [
     3,
     132,
     348,
     "M53,281C64,301 81,333 102,356 126,381 159,402 187,417",
     "189,415 194,420 186,419"
    ],
    [
     4,
     132,
     293,
     "M74,281C101,299 141,326 178,346 182,348 186,350 190,352",
     "191,350 197,355 189,354"
    ],
    [
     6,
     248,
     162,
     "M77,239C104,224 142,204 178,194 252,174 339,166 398,164",
     "398,161 405,163 398,166"
    ],
    [
     7,
     356,
     391,
     "M310,398C332,403 357,405 379,399 395,394 411,386 425,378",
     "423,376 431,374 426,380"
    ],
    [
     8,
     571,
     339,
     "M517,347C540,347 567,347 592,347",
     "592,344 600,347 592,350"
    ],
    [
     9,
     356,
     433,
     "M301,443C325,443 353,442 379,441 390,440 401,439 412,438",
     "412,436 419,438 412,441"
    ],
    [
     10,
     356,
     348,
     "M297,336C304,339 311,343 318,346 337,356 381,382 416,403",
     "417,401 422,407 414,405"
    ],
    [
     11,
     356,
     320,
     "M314,325C345,329 380,334 410,339",
     "410,336 417,340 409,341"
    ],
    [
     12,
     356,
     282,
     "M314,302C337,298 363,293 386,288",
     "386,286 394,287 387,291"
    ],
    [
     13,
     356,
     226,
     "M300,294C306,291 312,288 318,284 326,279 326,276 334,270 367,242 407,210 434,188",
     "432,186 439,184 435,190"
    ],
    [
     14,
     132,
     240,
     "M83,256C111,253 148,249 181,246",
     "180,243 188,245 181,248"
    ],
    [
     15,
     132,
     28,
     "M87,43C111,41 141,37 169,34",
     "168,32 176,34 169,37"
    ]
   ]
  }
 },
 "deposit": {
  "title": "Bank runs",
  "author": "Goldstein & Pauzner (2005)",
  "question": "Should a patient depositor withdraw early?",
  "scope": "At the start of period 1, the bank contract is already in place.",
  "guide": "The depositor learns their own type and receives a noisy signal. The true state of the economy and other depositors’ signals remain hidden.",
  "url": "https://doi.org/10.1111/j.1540-6261.2005.00762.x",
  "nodes": [
   "Initial contract",
   "Withdraw early or wait",
   "Own type",
   "Impatient with probability λ",
   "Patient depositor",
   "Economic state θ",
   "Uniform on [0, 1]",
   "Private signal",
   "θᵢ = θ + εᵢ",
   "Other private signals",
   "Compare expected payoffs",
   "Early liquidation value",
   "1 or R, depending on θ",
   "Investment at maturity",
   "R with chance p(θ), else 0",
   "Early withdrawal rate",
   "Payments over time",
   "Utility u(c₁ + c₂)"
  ],
  "actor": 4,
  "cut": 1,
  "edges": [
   {
    "num": 1,
    "s": 0,
    "r": "PRECEDES",
    "o": 1,
    "when": "pre",
    "refs": [
     "8.23",
     "6.24"
    ],
    "status": "yes"
   },
   {
    "num": 2,
    "s": 2,
    "r": "LAW",
    "o": 3,
    "when": "pre",
    "refs": [
     "5.18",
     "5.19"
    ],
    "status": "yes"
   },
   {
    "num": 3,
    "s": 4,
    "r": "RECEIVES",
    "o": 2,
    "when": "pre",
    "refs": [
     "5.19"
    ],
    "status": "yes"
   },
   {
    "num": 4,
    "s": 5,
    "r": "LAW",
    "o": 6,
    "when": "pre",
    "refs": [
     "6.3",
     "6.4",
     "8.10"
    ],
    "status": "yes"
   },
   {
    "num": 5,
    "s": 4,
    "r": "EXCLUDES",
    "o": 5,
    "when": "pre",
    "refs": [
     "6.4",
     "8.10",
     "8.11",
     "11.5"
    ],
    "status": "yes"
   },
   {
    "num": 6,
    "s": 7,
    "r": "LAW",
    "o": 8,
    "when": "pre",
    "refs": [
     "8.12"
    ],
    "status": "yes"
   },
   {
    "num": 7,
    "s": 4,
    "r": "RECEIVES",
    "o": 7,
    "when": "pre",
    "refs": [
     "8.6",
     "8.12"
    ],
    "status": "yes"
   },
   {
    "num": 8,
    "s": 4,
    "r": "EXCLUDES",
    "o": 9,
    "when": "pre",
    "refs": [
     "11.5"
    ],
    "status": "yes"
   },
   {
    "num": 9,
    "s": 10,
    "r": "REQUIRES",
    "o": 7,
    "when": "pre",
    "refs": [
     "8.18",
     "8.19",
     "8.24",
     "9.2"
    ],
    "status": "yes"
   },
   {
    "num": 10,
    "s": 7,
    "r": "AFFECTS",
    "o": 1,
    "when": "at",
    "refs": [
     "8.16",
     "11.11"
    ],
    "status": "yes"
   },
   {
    "num": 11,
    "s": 4,
    "r": "CHOOSES",
    "o": 1,
    "when": "at",
    "refs": [
     "8.23",
     "8.24",
     "11.11"
    ],
    "status": "yes"
   },
   {
    "num": 12,
    "s": 11,
    "r": "LAW",
    "o": 12,
    "when": "post",
    "refs": [
     "9.16",
     "9.21"
    ],
    "status": "yes"
   },
   {
    "num": 13,
    "s": 13,
    "r": "LAW",
    "o": 14,
    "when": "post",
    "refs": [
     "6.2",
     "9.17",
     "9.18"
    ],
    "status": "yes"
   },
   {
    "num": 14,
    "s": 15,
    "r": "AFFECTS",
    "o": 16,
    "when": "post",
    "refs": [
     "7.1",
     "7.2",
     "8.25",
     "9.1"
    ],
    "status": "yes"
   },
   {
    "num": 15,
    "s": 4,
    "r": "PAYOFF",
    "o": 17,
    "when": "post",
    "refs": [
     "5.17",
     "5.22"
    ],
    "status": "yes"
   }
  ],
  "note": "",
  "layout": {
   "w": 617,
   "h": 670,
   "boxes": [
    [
     0,
     326,
     510,
     117,
     41,
     [
      "Initial contract"
     ]
    ],
    [
     1,
     546,
     375,
     141,
     52,
     [
      "Withdraw early or",
      "wait"
     ]
    ],
    [
     2,
     326,
     644,
     88,
     41,
     [
      "Own type"
     ]
    ],
    [
     3,
     546,
     644,
     117,
     52,
     [
      "Impatient with",
      "probability λ"
     ]
    ],
    [
     4,
     76,
     409,
     137,
     41,
     [
      "Patient depositor"
     ]
    ],
    [
     5,
     326,
     239,
     140,
     41,
     [
      "Economic state θ"
     ]
    ],
    [
     6,
     546,
     234,
     135,
     41,
     [
      "Uniform on [0, 1]"
     ]
    ],
    [
     7,
     326,
     307,
     115,
     41,
     [
      "Private signal"
     ]
    ],
    [
     8,
     546,
     296,
     109,
     41,
     [
      "θᵢ = θ + εᵢ"
     ]
    ],
    [
     9,
     326,
     443,
     111,
     52,
     [
      "Other private",
      "signals"
     ]
    ],
    [
     10,
     76,
     254,
     151,
     52,
     [
      "Compare expected",
      "payoffs"
     ]
    ],
    [
     11,
     76,
     172,
     130,
     52,
     [
      "Early liquidation",
      "value"
     ]
    ],
    [
     12,
     326,
     172,
     144,
     52,
     [
      "1 or R, depending",
      "on θ"
     ]
    ],
    [
     13,
     76,
     99,
     115,
     52,
     [
      "Investment at",
      "maturity"
     ]
    ],
    [
     14,
     326,
     99,
     119,
     52,
     [
      "R with chance",
      "p(θ), else 0"
     ]
    ],
    [
     15,
     76,
     26,
     134,
     52,
     [
      "Early withdrawal",
      "rate"
     ]
    ],
    [
     16,
     326,
     26,
     125,
     52,
     [
      "Payments over",
      "time"
     ]
    ],
    [
     17,
     326,
     577,
     112,
     52,
     [
      "Utility u(c₁ +",
      "c₂)"
     ]
    ]
   ],
   "edges": [
    [
     1,
     437,
     434,
     "M378,489C385,486 392,482 398,479 436,458 476,429 505,407",
     "503,405 511,402 506,409"
    ],
    [
     2,
     437,
     636,
     "M370,644C401,644 443,644 478,644",
     "478,641 486,644 478,647"
    ],
    [
     3,
     203,
     541,
     "M87,429C102,458 132,511 167,549 200,584 212,589 254,613 260,617 267,620 274,623",
     "275,621 280,626 273,626"
    ],
    [
     4,
     437,
     228,
     "M396,237C419,237 445,236 469,236",
     "469,233 476,235 469,238"
    ],
    [
     5,
     203,
     292,
     "M93,388C110,368 137,339 167,321 196,304 212,319 238,300 248,292 245,284 254,276 259,272 264,268 269,264",
     "268,262 276,261 271,267"
    ],
    [
     6,
     437,
     293,
     "M384,304C414,303 451,301 482,299",
     "482,296 490,299 482,302"
    ],
    [
     7,
     203,
     331,
     "M115,388C131,380 150,370 167,363 172,361 219,344 260,330",
     "259,327 267,327 261,332"
    ],
    [
     8,
     203,
     414,
     "M144,418C181,423 225,429 261,434",
     "262,432 269,435 261,437"
    ],
    [
     9,
     203,
     258,
     "M151,263C179,267 210,272 238,279 245,281 252,283 260,285",
     "260,282 267,287 259,287"
    ],
    [
     10,
     437,
     327,
     "M384,325C409,332 439,342 466,350",
     "467,348 473,353 465,353"
    ],
    [
     11,
     326,
     377,
     "M144,403C152,402 160,402 167,401 271,393 390,385 466,380",
     "466,377 473,379 466,383"
    ],
    [
     12,
     203,
     164,
     "M141,172C173,172 211,172 245,172",
     "245,169 252,172 245,175"
    ],
    [
     13,
     203,
     91,
     "M133,99C170,99 219,99 258,99",
     "257,96 265,99 257,102"
    ],
    [
     14,
     203,
     18,
     "M143,26C177,26 220,26 255,26",
     "255,23 262,26 255,29"
    ],
    [
     15,
     203,
     475,
     "M102,430C135,457 197,506 254,541 257,543 260,544 263,546",
     "264,544 269,550 261,548"
    ]
   ]
  }
 },
 "fcc": {
  "title": "Spectrum auction",
  "author": "Milgrom & Segal (2020)",
  "question": "Will a bidder accept a lower price or exit?",
  "scope": "Round 3 of a descending price auction. The bidder is still active.",
  "guide": "The bidder sees their own price. The auction uses the history of active bidders to calculate prices. Whether a bidder sees that entire history is left open.",
  "url": "https://par.nsf.gov/servlets/purl/10339291",
  "nodes": [
   "Opening commitment",
   "Accept or exit",
   "Active bidder history",
   "Remove bidders who exit",
   "Round 3 price",
   "At most round 2 price",
   "Bidder",
   "Truthful bidding rule",
   "Own value",
   "Round 3 exits",
   "Round 4 active set",
   "Round 4 prices",
   "All prices unchanged",
   "Auction ends",
   "Final payment",
   "Last accepted price or zero",
   "Final payoff",
   "Payment less cost for winners, else zero"
  ],
  "actor": 6,
  "cut": 1,
  "edges": [
   {
    "num": 1,
    "s": 0,
    "r": "PRECEDES",
    "o": 1,
    "when": "pre",
    "refs": [
     "12.14",
     "12.15",
     "12.17"
    ],
    "status": "yes"
   },
   {
    "num": 2,
    "s": 2,
    "r": "LAW",
    "o": 3,
    "when": "pre",
    "refs": [
     "12.10",
     "12.14",
     "12.18"
    ],
    "status": "yes"
   },
   {
    "num": 3,
    "s": 4,
    "r": "REQUIRES",
    "o": 2,
    "when": "pre",
    "refs": [
     "12.12",
     "12.16"
    ],
    "status": "yes"
   },
   {
    "num": 4,
    "s": 4,
    "r": "LAW",
    "o": 5,
    "when": "pre",
    "refs": [
     "12.12",
     "12.17"
    ],
    "status": "yes"
   },
   {
    "num": 5,
    "s": 6,
    "r": "RECEIVES",
    "o": 4,
    "when": "pre",
    "refs": [
     "12.20",
     "12.21",
     "12.22"
    ],
    "status": "yes"
   },
   {
    "num": 6,
    "s": 6,
    "r": "CHOOSES",
    "o": 1,
    "when": "at",
    "refs": [
     "12.3",
     "12.5",
     "12.17"
    ],
    "status": "yes"
   },
   {
    "num": 7,
    "s": 7,
    "r": "REQUIRES",
    "o": 4,
    "when": "at",
    "refs": [
     "12.23"
    ],
    "status": "yes"
   },
   {
    "num": 8,
    "s": 7,
    "r": "REQUIRES",
    "o": 8,
    "when": "at",
    "refs": [
     "12.1",
     "12.23"
    ],
    "status": "yes"
   },
   {
    "num": 9,
    "s": 1,
    "r": "AFFECTS",
    "o": 9,
    "when": "at",
    "refs": [
     "12.17",
     "12.18"
    ],
    "status": "yes"
   },
   {
    "num": 10,
    "s": 10,
    "r": "REQUIRES",
    "o": 9,
    "when": "post",
    "refs": [
     "12.18"
    ],
    "status": "yes"
   },
   {
    "num": 11,
    "s": 10,
    "r": "AFFECTS",
    "o": 11,
    "when": "post",
    "refs": [
     "12.16",
     "12.18"
    ],
    "status": "yes"
   },
   {
    "num": 12,
    "s": 12,
    "r": "AFFECTS",
    "o": 13,
    "when": "post",
    "refs": [
     "12.17"
    ],
    "status": "yes"
   },
   {
    "num": 13,
    "s": 14,
    "r": "LAW",
    "o": 15,
    "when": "post",
    "refs": [
     "11.16",
     "12.6",
     "12.17"
    ],
    "status": "yes"
   },
   {
    "num": 14,
    "s": 6,
    "r": "PAYOFF",
    "o": 16,
    "when": "post",
    "refs": [
     "11.17",
     "12.1",
     "12.24"
    ],
    "status": "yes"
   },
   {
    "num": 15,
    "s": 16,
    "r": "LAW",
    "o": 17,
    "when": "post",
    "refs": [
     "12.24"
    ],
    "status": "yes"
   }
  ],
  "note": "",
  "layout": {
   "w": 763,
   "h": 503,
   "boxes": [
    [
     0,
     64,
     166,
     106,
     52,
     [
      "Opening",
      "commitment"
     ]
    ],
    [
     1,
     282,
     166,
     115,
     41,
     [
      "Accept or exit"
     ]
    ],
    [
     2,
     495,
     477,
     111,
     52,
     [
      "Active bidder",
      "history"
     ]
    ],
    [
     3,
     696,
     477,
     134,
     52,
     [
      "Remove bidders",
      "who exit"
     ]
    ],
    [
     4,
     282,
     404,
     118,
     41,
     [
      "Round 3 price"
     ]
    ],
    [
     5,
     495,
     404,
     130,
     52,
     [
      "At most round 2",
      "price"
     ]
    ],
    [
     6,
     64,
     322,
     68,
     41,
     [
      "Bidder"
     ]
    ],
    [
     7,
     64,
     442,
     128,
     52,
     [
      "Truthful bidding",
      "rule"
     ]
    ],
    [
     8,
     282,
     466,
     95,
     41,
     [
      "Own value"
     ]
    ],
    [
     9,
     495,
     173,
     116,
     41,
     [
      "Round 3 exits"
     ]
    ],
    [
     10,
     282,
     241,
     125,
     52,
     [
      "Round 4 active",
      "set"
     ]
    ],
    [
     11,
     495,
     246,
     125,
     41,
     [
      "Round 4 prices"
     ]
    ],
    [
     12,
     64,
     93,
     99,
     52,
     [
      "All prices",
      "unchanged"
     ]
    ],
    [
     13,
     282,
     93,
     111,
     41,
     [
      "Auction ends"
     ]
    ],
    [
     14,
     64,
     26,
     119,
     41,
     [
      "Final payment"
     ]
    ],
    [
     15,
     282,
     26,
     118,
     52,
     [
      "Last accepted",
      "price or zero"
     ]
    ],
    [
     16,
     282,
     322,
     102,
     41,
     [
      "Final payoff"
     ]
    ],
    [
     17,
     495,
     322,
     146,
     70,
     [
      "Payment less cost",
      "for winners, else",
      "zero"
     ]
    ]
   ],
   "edges": [
    [
     1,
     174,
     158,
     "M117,166C147,166 184,166 215,166",
     "215,163 222,166 215,169"
    ],
    [
     2,
     599,
     469,
     "M551,477C572,477 597,477 620,477",
     "620,474 627,477 620,480"
    ],
    [
     3,
     383,
     424,
     "M341,424C369,434 402,445 431,455",
     "431,452 437,457 430,457"
    ],
    [
     4,
     383,
     396,
     "M341,404C366,404 395,404 421,404",
     "420,401 428,404 420,407"
    ],
    [
     5,
     174,
     345,
     "M98,335C130,347 179,365 218,380",
     "218,377 224,382 217,382"
    ],
    [
     6,
     174,
     209,
     "M91,301C122,277 174,237 220,205 226,200 233,196 240,192",
     "238,190 246,188 241,194"
    ],
    [
     7,
     174,
     411,
     "M128,431C155,426 187,421 214,416",
     "214,413 221,414 214,418"
    ],
    [
     8,
     174,
     453,
     "M128,458C133,459 139,460 144,461 171,464 200,466 225,466",
     "225,464 233,466 225,469"
    ],
    [
     9,
     383,
     161,
     "M340,168C367,169 400,170 428,171",
     "428,168 435,171 427,173"
    ],
    [
     10,
     383,
     195,
     "M345,221C371,213 402,203 428,194",
     "427,192 435,192 429,197"
    ],
    [
     11,
     383,
     238,
     "M345,245C350,245 355,245 360,246 381,246 403,246 423,246",
     "423,244 431,246 423,249"
    ],
    [
     12,
     174,
     85,
     "M114,93C144,93 184,93 217,93",
     "217,90 225,93 217,96"
    ],
    [
     13,
     174,
     18,
     "M124,26C152,26 185,26 214,26",
     "214,23 221,26 214,29"
    ],
    [
     14,
     174,
     314,
     "M98,322C131,322 182,322 222,322",
     "222,319 229,322 222,325"
    ],
    [
     15,
     383,
     314,
     "M333,322C357,322 386,322 413,322",
     "413,319 420,322 413,325"
    ]
   ]
  }
 },
 "kidney": {
  "title": "Kidney exchange",
  "author": "Ashlagi & Roth (2011 draft)",
  "question": "Which pairs does a hospital report?",
  "scope": "Hospitals decide what to report before a central exchange matches patients and donors.",
  "guide": "A hospital knows the compatibility links among its own pairs. The paper also uses a distribution of hospital types to compute expected utility.",
  "url": "https://web.stanford.edu/~iashlagi/papers/LargeScaleKidneyExchange_6_30.pdf",
  "nodes": [
   "Hospital",
   "Local compatibility graph",
   "Type distribution",
   "Private hospital types",
   "Independent draws from the distribution",
   "Pairs to report",
   "Expected utility",
   "Central matching",
   "Reports from all hospitals",
   "Local pairs left over",
   "Internal matching",
   "Central plus internal matches"
  ],
  "actor": 0,
  "cut": 5,
  "edges": [
   {
    "num": 1,
    "s": 0,
    "r": "ENDOWED",
    "o": 1,
    "when": "pre",
    "refs": [
     "23.2",
     "23.3",
     "23.4"
    ],
    "status": "yes"
   },
   {
    "num": 2,
    "s": 0,
    "r": "ENDOWED",
    "o": 2,
    "when": "pre",
    "refs": [
     "23.2"
    ],
    "status": "qualify"
   },
   {
    "num": 3,
    "s": 3,
    "r": "LAW",
    "o": 4,
    "when": "pre",
    "refs": [
     "23.2",
     "23.3"
    ],
    "status": "yes"
   },
   {
    "num": 4,
    "s": 0,
    "r": "CHOOSES",
    "o": 5,
    "when": "at",
    "refs": [
     "23.1",
     "23.9",
     "21.2"
    ],
    "status": "yes"
   },
   {
    "num": 5,
    "s": 1,
    "r": "AFFECTS",
    "o": 5,
    "when": "at",
    "refs": [
     "23.3",
     "21.2"
    ],
    "status": "yes"
   },
   {
    "num": 6,
    "s": 6,
    "r": "REQUIRES",
    "o": 1,
    "when": "at",
    "refs": [
     "23.3",
     "23.4"
    ],
    "status": "yes"
   },
   {
    "num": 7,
    "s": 6,
    "r": "REQUIRES",
    "o": 2,
    "when": "at",
    "refs": [
     "23.2",
     "23.4"
    ],
    "status": "yes"
   },
   {
    "num": 8,
    "s": 5,
    "r": "PRECEDES",
    "o": 7,
    "when": "at",
    "refs": [
     "21.3",
     "21.4",
     "23.1"
    ],
    "status": "yes"
   },
   {
    "num": 9,
    "s": 8,
    "r": "AFFECTS",
    "o": 7,
    "when": "post",
    "refs": [
     "21.3",
     "21.4"
    ],
    "status": "yes"
   },
   {
    "num": 10,
    "s": 7,
    "r": "AFFECTS",
    "o": 9,
    "when": "post",
    "refs": [
     "21.5",
     "21.8"
    ],
    "status": "yes"
   },
   {
    "num": 11,
    "s": 7,
    "r": "PRECEDES",
    "o": 10,
    "when": "post",
    "refs": [
     "21.6",
     "21.8"
    ],
    "status": "yes"
   },
   {
    "num": 12,
    "s": 0,
    "r": "CHOOSES",
    "o": 10,
    "when": "post",
    "refs": [
     "21.6",
     "21.8",
     "21.9"
    ],
    "status": "yes"
   },
   {
    "num": 13,
    "s": 10,
    "r": "REQUIRES",
    "o": 9,
    "when": "post",
    "refs": [
     "21.8",
     "21.9"
    ],
    "status": "yes"
   },
   {
    "num": 14,
    "s": 0,
    "r": "PAYOFF",
    "o": 11,
    "when": "post",
    "refs": [
     "21.10"
    ],
    "status": "yes"
   }
  ],
  "note": "The cited passage describes a known distribution. It does not explicitly give this hospital the distribution before reporting.",
  "layout": {
   "w": 721,
   "h": 546,
   "boxes": [
    [
     0,
     154,
     26,
     79,
     41,
     [
      "Hospital"
     ]
    ],
    [
     1,
     338,
     134,
     107,
     70,
     [
      "Local",
      "compatibility",
      "graph"
     ]
    ],
    [
     3,
     644,
     26,
     127,
     52,
     [
      "Private hospital",
      "types"
     ]
    ],
    [
     4,
     644,
     134,
     152,
     70,
     [
      "Independent draws",
      "from the",
      "distribution"
     ]
    ],
    [
     5,
     208,
     243,
     119,
     41,
     [
      "Pairs to report"
     ]
    ],
    [
     6,
     427,
     26,
     125,
     41,
     [
      "Expected utility"
     ]
    ],
    [
     2,
     480,
     134,
     135,
     41,
     [
      "Type distribution"
     ]
    ],
    [
     7,
     208,
     337,
     138,
     41,
     [
      "Central matching"
     ]
    ],
    [
     8,
     354,
     243,
     130,
     52,
     [
      "Reports from all",
      "hospitals"
     ]
    ],
    [
     9,
     152,
     520,
     121,
     52,
     [
      "Local pairs left",
      "over"
     ]
    ],
    [
     10,
     96,
     425,
     140,
     41,
     [
      "Internal matching"
     ]
    ],
    [
     11,
     99,
     134,
     135,
     52,
     [
      "Central plus",
      "internal matches"
     ]
    ]
   ],
   "edges": [
    [
     1,
     274,
     76,
     "M188,47C213,61 247,81 276,98",
     "278,95 283,101 275,100"
    ],
    [
     3,
     658,
     76,
     "M644,52C644,64 644,77 644,90",
     "647,90 644,98 641,90"
    ],
    [
     4,
     230,
     134,
     "M168,47C172,53 176,61 179,68 197,117 204,178 207,213",
     "209,213 207,220 204,213"
    ],
    [
     5,
     300,
     193,
     "M296,170C278,185 256,202 239,217",
     "241,218 234,221 238,214"
    ],
    [
     6,
     412,
     76,
     "M411,46C400,59 385,77 372,93",
     "374,94 367,98 370,91"
    ],
    [
     7,
     476,
     76,
     "M437,46C445,63 457,87 466,106",
     "468,104 469,112 464,107"
    ],
    [
     8,
     230,
     293,
     "M208,264C208,276 208,293 208,307",
     "211,307 208,314 205,307"
    ],
    [
     9,
     308,
     293,
     "M314,269C293,282 267,298 247,311",
     "248,313 241,315 246,309"
    ],
    [
     10,
     217,
     425,
     "M205,358C199,385 189,436 173,478 172,480 171,483 170,486",
     "172,486 167,492 168,484"
    ],
    [
     11,
     170,
     381,
     "M171,358C163,362 155,368 148,373 138,381 128,390 120,399",
     "122,400 115,404 118,397"
    ],
    [
     12,
     28,
     243,
     "M114,36C69,49 0,78 0,133 0,133 0,133 0,338 0,365 21,385 43,400",
     "45,398 50,404 42,402"
    ],
    [
     13,
     147,
     470,
     "M108,446C115,458 124,473 132,486",
     "134,484 136,492 130,487"
    ],
    [
     14,
     153,
     76,
     "M144,46C136,62 125,83 116,100",
     "118,102 113,107 114,99"
    ]
   ]
  }
 },
 "school": {
  "title": "School choice",
  "author": "Pathak & Sönmez (2008)",
  "question": "How does a student rank three schools?",
  "scope": "Example 1 of the Boston mechanism. Student 2 submits a ranking before seats are assigned.",
  "guide": "The paper specifies the ranking decision. None of the accepted links records what this student saw beforehand. The graph leaves that question open.",
  "url": "https://economics.mit.edu/sites/default/files/publications/aer.98.4.1636.pdf",
  "nodes": [
   "Student 2",
   "School ranking",
   "Possible rankings",
   "Six orders",
   "Student 3’s report",
   "a over b over c",
   "Other reports",
   "Student 2’s best response",
   "First round assignments",
   "First choices",
   "School priorities",
   "School capacity",
   "Seats left",
   "Second round assignments",
   "Unplaced students’ second choices",
   "Final assignment",
   "Student utility"
  ],
  "actor": 0,
  "cut": 1,
  "edges": [
   {
    "num": 1,
    "s": 0,
    "r": "CHOOSES",
    "o": 1,
    "when": "at",
    "refs": [
     "4.26",
     "4.28",
     "5.16",
     "5.17"
    ],
    "status": "yes"
   },
   {
    "num": 2,
    "s": 2,
    "r": "LAW",
    "o": 3,
    "when": "pre",
    "refs": [
     "5.14",
     "5.16",
     "5.17"
    ],
    "status": "yes"
   },
   {
    "num": 3,
    "s": 4,
    "r": "LAW",
    "o": 5,
    "when": "at",
    "refs": [
     "4.24",
     "4.25",
     "5.16",
     "5.17"
    ],
    "status": "yes"
   },
   {
    "num": 4,
    "s": 6,
    "r": "AFFECTS",
    "o": 7,
    "when": "at",
    "refs": [
     "4.27",
     "4.28",
     "6.3"
    ],
    "status": "no"
   },
   {
    "num": 5,
    "s": 1,
    "r": "PRECEDES",
    "o": 8,
    "when": "at",
    "refs": [
     "4.13",
     "4.14",
     "4.19"
    ],
    "status": "yes"
   },
   {
    "num": 6,
    "s": 8,
    "r": "REQUIRES",
    "o": 9,
    "when": "post",
    "refs": [
     "4.13",
     "4.14"
    ],
    "status": "yes"
   },
   {
    "num": 7,
    "s": 8,
    "r": "REQUIRES",
    "o": 10,
    "when": "post",
    "refs": [
     "3.20",
     "3.21",
     "4.14"
    ],
    "status": "yes"
   },
   {
    "num": 8,
    "s": 8,
    "r": "REQUIRES",
    "o": 11,
    "when": "post",
    "refs": [
     "4.14",
     "5.14"
    ],
    "status": "yes"
   },
   {
    "num": 9,
    "s": 8,
    "r": "AFFECTS",
    "o": 12,
    "when": "post",
    "refs": [
     "4.14",
     "4.15",
     "4.17"
    ],
    "status": "yes"
   },
   {
    "num": 10,
    "s": 13,
    "r": "REQUIRES",
    "o": 14,
    "when": "post",
    "refs": [
     "4.15",
     "4.16",
     "4.17"
    ],
    "status": "yes"
   },
   {
    "num": 11,
    "s": 13,
    "r": "REQUIRES",
    "o": 12,
    "when": "post",
    "refs": [
     "4.17"
    ],
    "status": "yes"
   },
   {
    "num": 12,
    "s": 1,
    "r": "AFFECTS",
    "o": 15,
    "when": "post",
    "refs": [
     "4.13",
     "4.17",
     "4.18",
     "6.3"
    ],
    "status": "yes"
   },
   {
    "num": 13,
    "s": 15,
    "r": "AFFECTS",
    "o": 16,
    "when": "post",
    "refs": [
     "5.15",
     "6.3"
    ],
    "status": "yes"
   },
   {
    "num": 14,
    "s": 0,
    "r": "PAYOFF",
    "o": 16,
    "when": "post",
    "refs": [
     "5.15",
     "6.3",
     "6.4"
    ],
    "status": "yes"
   }
  ],
  "note": "In this example, the same two rankings are best for student 2 across student 1’s reports. The proposed dependence fails this specific test.",
  "layout": {
   "w": 793,
   "h": 392,
   "boxes": [
    [
     0,
     71,
     278,
     89,
     41,
     [
      "Student 2"
     ]
    ],
    [
     1,
     292,
     265,
     124,
     41,
     [
      "School ranking"
     ]
    ],
    [
     2,
     71,
     190,
     142,
     41,
     [
      "Possible rankings"
     ]
    ],
    [
     3,
     292,
     190,
     92,
     41,
     [
      "Six orders"
     ]
    ],
    [
     4,
     71,
     123,
     109,
     52,
     [
      "Student 3’s",
      "report"
     ]
    ],
    [
     5,
     292,
     123,
     124,
     41,
     [
      "a over b over c"
     ]
    ],
    [
     8,
     500,
     145,
     109,
     52,
     [
      "First round",
      "assignments"
     ]
    ],
    [
     9,
     719,
     21,
     109,
     41,
     [
      "First choices"
     ]
    ],
    [
     10,
     719,
     83,
     131,
     41,
     [
      "School priorities"
     ]
    ],
    [
     11,
     719,
     145,
     130,
     41,
     [
      "School capacity"
     ]
    ],
    [
     12,
     719,
     207,
     87,
     41,
     [
      "Seats left"
     ]
    ],
    [
     13,
     500,
     243,
     118,
     52,
     [
      "Second round",
      "assignments"
     ]
    ],
    [
     14,
     719,
     283,
     146,
     70,
     [
      "Unplaced",
      "students’ second",
      "choices"
     ]
    ],
    [
     15,
     500,
     371,
     138,
     41,
     [
      "Final assignment"
     ]
    ],
    [
     16,
     719,
     364,
     115,
     41,
     [
      "Student utility"
     ]
    ]
   ],
   "edges": [
    [
     1,
     186,
     261,
     "M116,275C146,273 186,271 221,269",
     "220,266 228,268 221,271"
    ],
    [
     2,
     186,
     182,
     "M142,190C173,190 208,190 236,190",
     "236,187 244,190 236,192"
    ],
    [
     3,
     186,
     115,
     "M126,123C154,123 190,123 220,123",
     "220,120 228,123 220,125"
    ],
    [
     5,
     392,
     186,
     "M328,244C361,225 409,197 446,175",
     "444,173 452,172 447,178"
    ],
    [
     6,
     608,
     52,
     "M537,118C566,98 608,71 646,52 651,49 655,47 659,45",
     "658,43 666,42 661,48"
    ],
    [
     7,
     608,
     100,
     "M555,129C582,121 615,112 645,103",
     "644,101 652,101 646,106"
    ],
    [
     8,
     608,
     137,
     "M555,145C582,145 616,145 646,145",
     "645,142 653,145 645,147"
    ],
    [
     9,
     608,
     162,
     "M555,160C589,170 633,182 667,192",
     "667,189 674,194 666,194"
    ],
    [
     10,
     608,
     251,
     "M559,253C583,258 611,263 637,268",
     "638,265 644,269 637,270"
    ],
    [
     11,
     608,
     221,
     "M559,238C581,236 607,233 630,229 642,227 655,224 667,221",
     "666,219 674,219 668,224"
    ],
    [
     12,
     392,
     351,
     "M303,285C315,308 338,343 369,359 385,368 404,372 422,374",
     "422,371 429,374 421,376"
    ],
    [
     13,
     608,
     359,
     "M569,368C596,367 626,366 653,366",
     "653,363 660,365 653,368"
    ],
    [
     14,
     392,
     305,
     "M116,283C238,297 580,337 630,346 638,347 645,348 653,350",
     "653,347 660,351 652,352"
    ]
   ]
  }
 },
 "ride": {
  "title": "Ride sharing",
  "author": "Ma, Fang & Parkes (2021 draft)",
  "question": "How does a driver respond to a dispatch?",
  "scope": "An available driver in the first period of the full information model.",
  "guide": "The paper assumes drivers know supply and demand. The platform sends a pickup request and an offer. Actual earnings come later.",
  "url": "https://arxiv.org/pdf/1801.04015",
  "nodes": [
   "Driver",
   "Supply and demand",
   "Platform",
   "Pickup request",
   "Initial state",
   "Rider details",
   "Offered pay",
   "Available actions",
   "First driver action",
   "All drivers’ actions",
   "Actual pay",
   "Offer if followed, zero otherwise",
   "Next driver state",
   "Current utility"
  ],
  "actor": 0,
  "cut": 8,
  "edges": [
   {
    "num": 1,
    "s": 0,
    "r": "ENDOWED",
    "o": 1,
    "when": "pre",
    "refs": [
     "8.10",
     "8.11",
     "8.12"
    ],
    "status": "yes"
   },
   {
    "num": 2,
    "s": 2,
    "r": "ENDOWED",
    "o": 1,
    "when": "pre",
    "refs": [
     "8.10"
    ],
    "status": "yes"
   },
   {
    "num": 3,
    "s": 3,
    "r": "REQUIRES",
    "o": 4,
    "when": "pre",
    "refs": [
     "17.14",
     "18.2",
     "18.6"
    ],
    "status": "yes"
   },
   {
    "num": 4,
    "s": 3,
    "r": "REQUIRES",
    "o": 5,
    "when": "pre",
    "refs": [
     "18.6"
    ],
    "status": "yes"
   },
   {
    "num": 5,
    "s": 0,
    "r": "RECEIVES",
    "o": 3,
    "when": "pre",
    "refs": [
     "9.24",
     "9.27",
     "18.8"
    ],
    "status": "yes"
   },
   {
    "num": 6,
    "s": 0,
    "r": "RECEIVES",
    "o": 6,
    "when": "pre",
    "refs": [
     "9.25",
     "9.27",
     "18.6"
    ],
    "status": "yes"
   },
   {
    "num": 7,
    "s": 3,
    "r": "AFFECTS",
    "o": 7,
    "when": "pre",
    "refs": [
     "18.8"
    ],
    "status": "yes"
   },
   {
    "num": 8,
    "s": 0,
    "r": "CHOOSES",
    "o": 8,
    "when": "at",
    "refs": [
     "9.27",
     "18.7",
     "18.8"
    ],
    "status": "yes"
   },
   {
    "num": 9,
    "s": 8,
    "r": "AFFECTS",
    "o": 9,
    "when": "at",
    "refs": [
     "18.2"
    ],
    "status": "yes"
   },
   {
    "num": 10,
    "s": 2,
    "r": "RECEIVES",
    "o": 9,
    "when": "post",
    "refs": [
     "18.9"
    ],
    "status": "yes"
   },
   {
    "num": 11,
    "s": 10,
    "r": "LAW",
    "o": 11,
    "when": "post",
    "refs": [
     "18.9",
     "18.11"
    ],
    "status": "yes"
   },
   {
    "num": 12,
    "s": 8,
    "r": "AFFECTS",
    "o": 12,
    "when": "post",
    "refs": [
     "17.22",
     "18.1"
    ],
    "status": "yes"
   },
   {
    "num": 13,
    "s": 0,
    "r": "PAYOFF",
    "o": 13,
    "when": "post",
    "refs": [
     "19.5",
     "19.10"
    ],
    "status": "yes"
   },
   {
    "num": 14,
    "s": 13,
    "r": "REQUIRES",
    "o": 10,
    "when": "post",
    "refs": [
     "19.6"
    ],
    "status": "yes"
   }
  ],
  "note": "",
  "layout": {
   "w": 723,
   "h": 465,
   "boxes": [
    [
     0,
     40,
     195,
     64,
     41,
     [
      "Driver"
     ]
    ],
    [
     1,
     251,
     66,
     158,
     41,
     [
      "Supply and demand"
     ]
    ],
    [
     2,
     40,
     21,
     80,
     41,
     [
      "Platform"
     ]
    ],
    [
     3,
     251,
     352,
     124,
     41,
     [
      "Pickup request"
     ]
    ],
    [
     4,
     476,
     320,
     96,
     41,
     [
      "Initial state"
     ]
    ],
    [
     5,
     476,
     382,
     108,
     41,
     [
      "Rider details"
     ]
    ],
    [
     6,
     251,
     128,
     103,
     41,
     [
      "Offered pay"
     ]
    ],
    [
     7,
     476,
     444,
     137,
     41,
     [
      "Available actions"
     ]
    ],
    [
     8,
     251,
     195,
     95,
     52,
     [
      "First driver",
      "action"
     ]
    ],
    [
     9,
     476,
     48,
     103,
     52,
     [
      "All drivers’",
      "actions"
     ]
    ],
    [
     10,
     476,
     258,
     95,
     41,
     [
      "Actual pay"
     ]
    ],
    [
     11,
     664,
     258,
     117,
     70,
     [
      "Offer if",
      "followed, zero",
      "otherwise"
     ]
    ],
    [
     12,
     476,
     195,
     134,
     41,
     [
      "Next driver state"
     ]
    ],
    [
     13,
     251,
     262,
     113,
     41,
     [
      "Current utility"
     ]
    ]
   ],
   "edges": [
    [
     1,
     126,
     92,
     "M57,174C67,161 82,146 96,135 121,116 151,101 179,90",
     "178,87 185,87 179,92"
    ],
    [
     2,
     126,
     26,
     "M81,30C86,32 91,33 96,34 118,39 141,44 163,48",
     "164,46 170,50 162,51"
    ],
    [
     3,
     369,
     324,
     "M313,343C346,338 387,332 419,328",
     "419,325 426,327 419,330"
    ],
    [
     4,
     369,
     357,
     "M313,360C345,364 382,369 414,373",
     "414,371 421,374 413,376"
    ],
    [
     5,
     126,
     246,
     "M58,215C68,227 82,242 96,254 130,282 172,308 204,326",
     "205,324 210,330 202,329"
    ],
    [
     6,
     126,
     147,
     "M73,182C80,179 89,176 96,174 127,163 162,152 191,144",
     "190,142 198,142 191,147"
    ],
    [
     7,
     369,
     383,
     "M301,372C316,378 332,385 346,391 369,400 393,410 415,419",
     "416,417 422,422 414,422"
    ],
    [
     8,
     126,
     187,
     "M72,195C105,195 155,195 195,195",
     "194,192 202,195 194,197"
    ],
    [
     9,
     369,
     111,
     "M299,175C310,170 321,164 330,159 369,135 410,103 438,79",
     "436,78 444,75 440,82"
    ],
    [
     10,
     251,
     11,
     "M81,18C103,17 131,16 156,18 247,22 352,33 416,40",
     "416,38 423,41 415,43"
    ],
    [
     11,
     575,
     250,
     "M524,258C546,258 572,258 597,258",
     "596,255 604,258 596,260"
    ],
    [
     12,
     369,
     187,
     "M299,195C329,195 367,195 400,195",
     "400,192 408,195 400,197"
    ],
    [
     13,
     126,
     207,
     "M73,207C80,210 89,213 96,215 126,225 158,235 186,243",
     "187,241 193,245 185,246"
    ],
    [
     14,
     369,
     251,
     "M308,261C342,260 386,259 420,259",
     "419,256 427,258 420,261"
    ]
   ]
  }
 },
 "food": {
  "title": "Food banks",
  "author": "Prendergast (2016 draft)",
  "question": "How much does a food bank bid?",
  "scope": "The first auction in the model in Section 5.3. Bidders start with equal shares per person.",
  "guide": "The model assumes that food banks know total supply over the interval and equilibrium prices. They see what arrived this period before bidding.",
  "url": "https://bfi.uchicago.edu/wp-content/uploads/11.1-Prendergast-food4-model.pdf",
  "nodes": [
   "Outside supply type",
   "Independent draw, mean 1",
   "Food bank",
   "Allocation agency",
   "Outside supply per person",
   "μᵢ × Dⱼ",
   "Total supply by food",
   "Equilibrium prices",
   "Current arrivals",
   "Other food banks",
   "Announce share rule",
   "Unit bid",
   "Winning bidder",
   "Prices by food",
   "Highest bid wins and pays its bid",
   "Total revenue",
   "Redistributed shares",
   "Utility from allocated and outside food"
  ],
  "actor": 2,
  "cut": 11,
  "edges": [
   {
    "num": 1,
    "s": 0,
    "r": "LAW",
    "o": 1,
    "when": "pre",
    "refs": [
     "28.3",
     "28.4"
    ],
    "status": "yes"
   },
   {
    "num": 2,
    "s": 2,
    "r": "ENDOWED",
    "o": 0,
    "when": "pre",
    "refs": [
     "29.6",
     "28.4"
    ],
    "status": "qualify"
   },
   {
    "num": 3,
    "s": 3,
    "r": "EXCLUDES",
    "o": 0,
    "when": "pre",
    "refs": [
     "28.2",
     "28.16"
    ],
    "status": "yes"
   },
   {
    "num": 4,
    "s": 4,
    "r": "LAW",
    "o": 5,
    "when": "pre",
    "refs": [
     "28.2",
     "28.4"
    ],
    "status": "yes"
   },
   {
    "num": 5,
    "s": 2,
    "r": "ENDOWED",
    "o": 6,
    "when": "pre",
    "refs": [
     "28.9",
     "31.5"
    ],
    "status": "yes"
   },
   {
    "num": 6,
    "s": 2,
    "r": "ENDOWED",
    "o": 7,
    "when": "pre",
    "refs": [
     "31.18"
    ],
    "status": "yes"
   },
   {
    "num": 7,
    "s": 2,
    "r": "RECEIVES",
    "o": 8,
    "when": "pre",
    "refs": [
     "31.6"
    ],
    "status": "yes"
   },
   {
    "num": 8,
    "s": 9,
    "r": "RECEIVES",
    "o": 8,
    "when": "pre",
    "refs": [
     "31.6"
    ],
    "status": "yes"
   },
   {
    "num": 9,
    "s": 10,
    "r": "PRECEDES",
    "o": 11,
    "when": "pre",
    "refs": [
     "31.4",
     "31.5",
     "31.6",
     "31.13"
    ],
    "status": "yes"
   },
   {
    "num": 10,
    "s": 2,
    "r": "CHOOSES",
    "o": 11,
    "when": "at",
    "refs": [
     "30.18",
     "31.6"
    ],
    "status": "yes"
   },
   {
    "num": 11,
    "s": 11,
    "r": "AFFECTS",
    "o": 12,
    "when": "post",
    "refs": [
     "30.19",
     "31.7"
    ],
    "status": "yes"
   },
   {
    "num": 12,
    "s": 13,
    "r": "LAW",
    "o": 14,
    "when": "post",
    "refs": [
     "30.19",
     "30.21"
    ],
    "status": "yes"
   },
   {
    "num": 13,
    "s": 15,
    "r": "REQUIRES",
    "o": 13,
    "when": "post",
    "refs": [
     "30.21",
     "30.22"
    ],
    "status": "yes"
   },
   {
    "num": 14,
    "s": 15,
    "r": "AFFECTS",
    "o": 16,
    "when": "post",
    "refs": [
     "30.20",
     "31.8",
     "31.13",
     "31.14"
    ],
    "status": "yes"
   },
   {
    "num": 15,
    "s": 2,
    "r": "PAYOFF",
    "o": 17,
    "when": "post",
    "refs": [
     "28.1",
     "28.5",
     "31.10"
    ],
    "status": "yes"
   }
  ],
  "note": "The paper discusses private knowledge of supply types in a different section. The reviewer found insufficient support for carrying that assumption into this model.",
  "layout": {
   "w": 599,
   "h": 667,
   "boxes": [
    [
     0,
     308,
     641,
     124,
     52,
     [
      "Outside supply",
      "type"
     ]
    ],
    [
     1,
     524,
     641,
     149,
     52,
     [
      "Independent draw,",
      "mean 1"
     ]
    ],
    [
     3,
     71,
     641,
     142,
     41,
     [
      "Allocation agency"
     ]
    ],
    [
     4,
     71,
     574,
     124,
     52,
     [
      "Outside supply",
      "per person"
     ]
    ],
    [
     5,
     308,
     574,
     85,
     41,
     [
      "μᵢ × Dⱼ"
     ]
    ],
    [
     2,
     71,
     314,
     95,
     41,
     [
      "Food bank"
     ]
    ],
    [
     6,
     308,
     257,
     125,
     52,
     [
      "Total supply by",
      "food"
     ]
    ],
    [
     7,
     308,
     330,
     99,
     52,
     [
      "Equilibrium",
      "prices"
     ]
    ],
    [
     8,
     308,
     490,
     127,
     41,
     [
      "Current arrivals"
     ]
    ],
    [
     9,
     71,
     507,
     140,
     41,
     [
      "Other food banks"
     ]
    ],
    [
     10,
     71,
     440,
     134,
     52,
     [
      "Announce share",
      "rule"
     ]
    ],
    [
     11,
     308,
     411,
     75,
     41,
     [
      "Unit bid"
     ]
    ],
    [
     12,
     524,
     411,
     125,
     41,
     [
      "Winning bidder"
     ]
    ],
    [
     13,
     308,
     26,
     120,
     41,
     [
      "Prices by food"
     ]
    ],
    [
     14,
     524,
     26,
     134,
     52,
     [
      "Highest bid wins",
      "and pays its bid"
     ]
    ],
    [
     15,
     71,
     66,
     116,
     41,
     [
      "Total revenue"
     ]
    ],
    [
     16,
     308,
     93,
     113,
     52,
     [
      "Redistributed",
      "shares"
     ]
    ],
    [
     17,
     308,
     175,
     114,
     70,
     [
      "Utility from",
      "allocated and",
      "outside food"
     ]
    ]
   ],
   "edges": [
    [
     1,
     411,
     633,
     "M371,641C392,641 417,641 440,641",
     "440,638 448,641 440,644"
    ],
    [
     3,
     193,
     633,
     "M142,641C172,641 207,641 237,641",
     "237,638 245,641 237,644"
    ],
    [
     4,
     193,
     566,
     "M133,574C172,574 220,574 256,574",
     "256,571 264,574 256,577"
    ],
    [
     5,
     193,
     269,
     "M119,303C153,294 199,283 237,274",
     "236,272 244,272 237,277"
    ],
    [
     6,
     193,
     312,
     "M119,317C157,320 210,323 250,326",
     "250,323 257,327 250,329"
    ],
    [
     7,
     193,
     390,
     "M89,335C105,353 131,380 158,398 186,415 201,404 229,423 238,429 237,434 245,442 253,449 262,457 270,464",
     "272,461 276,468 269,466"
    ],
    [
     8,
     193,
     488,
     "M141,502C171,500 206,497 236,495",
     "235,493 243,495 236,498"
    ],
    [
     9,
     193,
     432,
     "M138,445C166,446 199,445 229,440 240,438 251,434 262,430",
     "261,428 269,428 263,433"
    ],
    [
     10,
     193,
     343,
     "M119,333C161,350 221,375 262,392",
     "263,390 269,395 261,395"
    ],
    [
     11,
     411,
     403,
     "M346,411C375,411 417,411 452,411",
     "452,408 460,411 452,414"
    ],
    [
     12,
     411,
     18,
     "M369,26C393,26 422,26 448,26",
     "448,23 455,26 448,29"
    ],
    [
     13,
     193,
     32,
     "M130,56C163,50 205,43 240,37",
     "239,35 247,36 240,40"
    ],
    [
     14,
     193,
     73,
     "M129,76C139,78 149,79 158,81 186,84 217,87 243,89",
     "243,86 250,89 242,91"
    ],
    [
     15,
     193,
     209,
     "M101,293C118,282 139,268 158,256 186,239 217,222 244,208",
     "242,206 250,204 245,210"
    ]
   ]
  }
 },
 "transit": {
  "title": "Fare inspection",
  "author": "Yin et al. (2012)",
  "question": "Does a rider buy a ticket?",
  "scope": "A rider has chosen a trip. Inspectors have committed to a random inspection policy.",
  "guide": "The paper assumes that the rider knows the chance of inspection on this trip. It also specifies that riders observe the inspection policy.",
  "url": "https://www.cs.cmu.edu/afs/cs/Web/People/sandholm/TRUSTS.iaai12.pdf",
  "nodes": [
   "Transit police",
   "Inspection policy",
   "Probabilities over feasible plans",
   "Decision to ride",
   "Buy a ticket or not",
   "Rider",
   "Trip inspection probability",
   "Rider type",
   "Fixed trip",
   "Inspection coverage",
   "Crowd and duration",
   "Chance under one plan",
   "Combined coverage capped at 1",
   "Average over plans",
   "Rider payoff",
   "Fare or expected fine as a cost",
   "Caught without ticket",
   "Fine paid",
   "Total expected revenue",
   "Rider type probability",
   "Share of route traffic"
  ],
  "actor": 5,
  "cut": 4,
  "edges": [
   {
    "num": 1,
    "s": 0,
    "r": "CHOOSES",
    "o": 1,
    "when": "pre",
    "refs": [
     "1.27",
     "1.28"
    ],
    "status": "yes"
   },
   {
    "num": 2,
    "s": 1,
    "r": "LAW",
    "o": 2,
    "when": "pre",
    "refs": [
     "1.28",
     "2.48",
     "3.5"
    ],
    "status": "yes"
   },
   {
    "num": 3,
    "s": 3,
    "r": "PRECEDES",
    "o": 4,
    "when": "pre",
    "refs": [
     "1.28"
    ],
    "status": "yes"
   },
   {
    "num": 4,
    "s": 5,
    "r": "RECEIVES",
    "o": 1,
    "when": "pre",
    "refs": [
     "1.28",
     "2.35"
    ],
    "status": "yes"
   },
   {
    "num": 5,
    "s": 5,
    "r": "ENDOWED",
    "o": 6,
    "when": "pre",
    "refs": [
     "3.16",
     "3.17"
    ],
    "status": "yes"
   },
   {
    "num": 6,
    "s": 7,
    "r": "LAW",
    "o": 8,
    "when": "pre",
    "refs": [
     "2.36",
     "3.13",
     "3.18",
     "3.19"
    ],
    "status": "yes"
   },
   {
    "num": 7,
    "s": 9,
    "r": "REQUIRES",
    "o": 10,
    "when": "pre",
    "refs": [
     "3.3",
     "3.4"
    ],
    "status": "yes"
   },
   {
    "num": 8,
    "s": 11,
    "r": "LAW",
    "o": 12,
    "when": "pre",
    "refs": [
     "3.22",
     "3.27",
     "3.28",
     "3.31"
    ],
    "status": "yes"
   },
   {
    "num": 9,
    "s": 6,
    "r": "LAW",
    "o": 13,
    "when": "pre",
    "refs": [
     "3.22",
     "3.23",
     "4.18"
    ],
    "status": "yes"
   },
   {
    "num": 10,
    "s": 5,
    "r": "CHOOSES",
    "o": 4,
    "when": "at",
    "refs": [
     "2.34",
     "2.35",
     "2.37",
     "3.17"
    ],
    "status": "yes"
   },
   {
    "num": 11,
    "s": 5,
    "r": "PAYOFF",
    "o": 14,
    "when": "at",
    "refs": [
     "3.17",
     "3.22"
    ],
    "status": "yes"
   },
   {
    "num": 12,
    "s": 14,
    "r": "LAW",
    "o": 15,
    "when": "at",
    "refs": [
     "3.15",
     "3.22",
     "3.23"
    ],
    "status": "yes"
   },
   {
    "num": 13,
    "s": 16,
    "r": "AFFECTS",
    "o": 17,
    "when": "post",
    "refs": [
     "1.4",
     "3.15",
     "3.22"
    ],
    "status": "yes"
   },
   {
    "num": 14,
    "s": 0,
    "r": "PAYOFF",
    "o": 18,
    "when": "post",
    "refs": [
     "1.29",
     "2.1",
     "3.33"
    ],
    "status": "yes"
   },
   {
    "num": 15,
    "s": 19,
    "r": "LAW",
    "o": 20,
    "when": "pre",
    "refs": [
     "3.34",
     "3.35"
    ],
    "status": "yes"
   }
  ],
  "note": "",
  "layout": {
   "w": 598,
   "h": 684,
   "boxes": [
    [
     0,
     74,
     390,
     114,
     41,
     [
      "Transit police"
     ]
    ],
    [
     1,
     319,
     447,
     135,
     41,
     [
      "Inspection policy"
     ]
    ],
    [
     2,
     528,
     447,
     110,
     70,
     [
      "Probabilities",
      "over feasible",
      "plans"
     ]
    ],
    [
     3,
     74,
     463,
     128,
     41,
     [
      "Decision to ride"
     ]
    ],
    [
     4,
     319,
     516,
     120,
     52,
     [
      "Buy a ticket or",
      "not"
     ]
    ],
    [
     5,
     74,
     568,
     60,
     41,
     [
      "Rider"
     ]
    ],
    [
     6,
     319,
     655,
     122,
     52,
     [
      "Trip inspection",
      "probability"
     ]
    ],
    [
     7,
     74,
     312,
     93,
     41,
     [
      "Rider type"
     ]
    ],
    [
     8,
     319,
     312,
     86,
     41,
     [
      "Fixed trip"
     ]
    ],
    [
     9,
     74,
     245,
     93,
     52,
     [
      "Inspection",
      "coverage"
     ]
    ],
    [
     10,
     319,
     245,
     97,
     52,
     [
      "Crowd and",
      "duration"
     ]
    ],
    [
     11,
     74,
     172,
     148,
     52,
     [
      "Chance under one",
      "plan"
     ]
    ],
    [
     12,
     319,
     172,
     159,
     52,
     [
      "Combined coverage",
      "capped at 1"
     ]
    ],
    [
     13,
     528,
     658,
     114,
     52,
     [
      "Average over",
      "plans"
     ]
    ],
    [
     14,
     319,
     587,
     105,
     41,
     [
      "Rider payoff"
     ]
    ],
    [
     15,
     528,
     585,
     138,
     52,
     [
      "Fare or expected",
      "fine as a cost"
     ]
    ],
    [
     16,
     74,
     99,
     125,
     52,
     [
      "Caught without",
      "ticket"
     ]
    ],
    [
     17,
     319,
     99,
     86,
     41,
     [
      "Fine paid"
     ]
    ],
    [
     18,
     319,
     379,
     123,
     52,
     [
      "Total expected",
      "revenue"
     ]
    ],
    [
     19,
     74,
     26,
     93,
     52,
     [
      "Rider type",
      "probability"
     ]
    ],
    [
     20,
     319,
     26,
     120,
     52,
     [
      "Share of route",
      "traffic"
     ]
    ]
   ],
   "edges": [
    [
     1,
     194,
     404,
     "M131,403C164,411 207,421 243,429",
     "243,427 250,431 242,432"
    ],
    [
     2,
     429,
     439,
     "M387,447C412,447 440,447 465,447",
     "464,444 472,447 464,450"
    ],
    [
     3,
     194,
     469,
     "M138,472C165,476 196,481 224,488 233,490 242,492 251,495",
     "251,492 258,497 250,497"
    ],
    [
     4,
     194,
     501,
     "M104,555C122,547 144,538 164,530 190,520 202,527 224,509 235,499 229,490 240,480 243,477 246,475 250,472",
     "248,470 256,469 251,475"
    ],
    [
     5,
     194,
     605,
     "M104,584C121,594 143,605 164,613 191,623 222,632 249,639",
     "250,637 257,641 249,642"
    ],
    [
     6,
     194,
     304,
     "M121,312C162,312 224,312 267,312",
     "267,309 274,312 267,315"
    ],
    [
     7,
     194,
     237,
     "M121,245C161,245 219,245 262,245",
     "262,242 269,245 262,248"
    ],
    [
     8,
     194,
     164,
     "M148,172C174,172 204,172 231,172",
     "231,169 238,172 231,175"
    ],
    [
     9,
     429,
     649,
     "M381,656C406,656 436,657 462,657",
     "462,654 470,657 462,660"
    ],
    [
     10,
     194,
     539,
     "M104,565C135,562 183,556 224,547 233,545 242,542 251,539",
     "250,537 258,537 251,542"
    ],
    [
     11,
     194,
     581,
     "M104,576C122,581 144,586 164,589 195,592 229,592 258,591",
     "257,588 265,591 257,594"
    ],
    [
     12,
     429,
     578,
     "M372,586C396,586 424,586 451,586",
     "450,583 458,586 450,588"
    ],
    [
     13,
     194,
     91,
     "M137,99C177,99 229,99 267,99",
     "267,96 274,99 267,102"
    ],
    [
     14,
     194,
     376,
     "M131,387C166,386 212,384 249,382",
     "249,379 256,382 249,385"
    ],
    [
     15,
     194,
     18,
     "M121,26C157,26 209,26 250,26",
     "250,23 258,26 250,29"
    ]
   ]
  }
 }
};
