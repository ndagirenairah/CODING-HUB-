import type { World, Mission } from "../lib/types";

export const WORLDS: World[] = [
  {
    id: "supermarket",
    name: "Supermarket",
    tagline: "Variables · Arithmetic · Functions",
    emoji: "🛒",
    gradient: "from-emerald-400 to-teal-500",
    accent: "#10b981",
    concepts: ["Variables", "Arithmetic", "Functions"],
    unlockXp: 0,
  },
  {
    id: "banking",
    name: "Banking",
    tagline: "Conditionals · Logic · Decisions",
    emoji: "🏦",
    gradient: "from-amber-400 to-orange-500",
    accent: "#f59e0b",
    concepts: ["Conditionals", "Logic", "Functions"],
    unlockXp: 350,
  },
  {
    id: "hospital",
    name: "Hospital",
    tagline: "Booleans · Decision Making · Validation",
    emoji: "🏥",
    gradient: "from-rose-400 to-pink-500",
    accent: "#f43f5e",
    concepts: ["Booleans", "Decision Making", "Validation"],
    unlockXp: 800,
  },
  {
    id: "school",
    name: "School",
    tagline: "Loops · Lists · Data Processing",
    emoji: "🏫",
    gradient: "from-sky-400 to-indigo-500",
    accent: "#0ea5e9",
    concepts: ["Loops", "Lists", "Data Processing"],
    unlockXp: 1400,
  },
  {
    id: "startup",
    name: "Tech Startup",
    tagline: "APIs · Frontend Logic · Backend Thinking",
    emoji: "🚀",
    gradient: "from-violet-400 to-fuchsia-500",
    accent: "#8b5cf6",
    concepts: ["APIs", "Objects", "String Logic"],
    unlockXp: 2200,
  },
  {
    id: "farm",
    name: "Smart Farming",
    tagline: "Automation · Sensors · Real-time",
    emoji: "🌾",
    gradient: "from-lime-400 to-green-500",
    accent: "#84cc16",
    concepts: ["Automation", "Sensors", "Thresholds"],
    unlockXp: 3200,
  },
];

export const MISSIONS: Mission[] = [
  /* ===================== WORLD 1: SUPERMARKET ===================== */
  {
    id: "sup-receipt",
    title: "Receipt Total",
    worldId: "supermarket",
    difficulty: "Beginner",
    xp: 60,
    coins: 20,
    concepts: ["Variables", "Addition"],
    scenario:
      "FreshMart's cashier serves 500 customers a day. For every basket she must add up the item prices by hand — slow and error-prone. The first basket holds milk ($3), bread ($2), eggs ($4) and juice ($5). Build the logic that totals a basket so it never miscounts.",
    scenarioEmoji: "🧾",
    thinking: [
      {
        q: "Why is adding prices by hand a problem at this scale?",
        options: ["It is faster", "It is slow and mistakes cost money", "Customers prefer it"],
        correctIndex: 1,
      },
      {
        q: "What does the program fundamentally need to do?",
        options: ["Print the shop name", "Combine several prices into one total", "Delete the items"],
        correctIndex: 1,
      },
    ],
    decomposition: [
      { step: "Store each item's price in its own named variable", hint: "A variable is a labelled box for one value." },
      { step: "Combine the prices with addition", hint: "The + operator works on more than two numbers at once." },
      { step: "Send the result to the screen", hint: "print() / console.log() shows output." },
    ],
    prediction: {
      id: "p-sup-receipt",
      title: "Predict the total",
      language: "python",
      code: "total = 0\ntotal = total + 7\ntotal = total + 5\nprint(total)",
      answers: ["12"],
      explanation: "total starts at 0, then 7 then 5 are added: 0 + 7 + 5 = 12. A variable's value updates each time you reassign it.",
    },
    starter: {
      python: "# Prices in the basket\nmilk = 3\nbread = 2\neggs = 4\njuice = 5\n\n# TODO: calculate the total, then print it\n",
      javascript:
        "// Prices in the basket\nconst milk = 3;\nconst bread = 2;\nconst eggs = 4;\nconst juice = 5;\n\n// TODO: calculate the total, then print it\n",
    },
    expectedOutput: "14",
    hints: [
      "You already have four named prices. What one operator joins them into a single total?",
      "Addition can chain many values: a + b + c + d.",
      "A result nobody sees is useless — which command displays it?",
    ],
    solution: {
      python: "milk = 3\nbread = 2\neggs = 4\njuice = 5\nprint(milk + bread + eggs + juice)",
      javascript:
        "const milk = 3;\nconst bread = 2;\nconst eggs = 4;\nconst juice = 5;\nconsole.log(milk + bread + eggs + juice);",
    },
    reflection: {
      why: "We gave each price a name (a variable) and then combined them with +. Naming data turns a messy real-world basket into something the computer can reason about precisely.",
      transfer: ["Summing any list of quantities", "Calculating a bill or invoice", "Adding up scores in a game"],
    },
  },
  {
    id: "sup-restock",
    title: "Restock Alert",
    worldId: "supermarket",
    difficulty: "Beginner",
    xp: 70,
    coins: 25,
    concepts: ["Variables", "Subtraction"],
    scenario:
      "A cereal shelf currently holds 24 boxes. Store policy says a shelf is healthy only at 30 boxes or more. The night-shift worker needs to know exactly how many boxes to bring from the warehouse.",
    scenarioEmoji: "📦",
    thinking: [
      {
        q: "What information do you actually need to compute the order?",
        options: ["The current count and the target count", "The price of cereal", "The worker's name"],
        correctIndex: 0,
      },
      {
        q: "Which operation finds 'how many more are needed'?",
        options: ["Multiplication", "Subtraction", "Division"],
        correctIndex: 1,
      },
    ],
    decomposition: [
      { step: "Store the current stock level", hint: "current = 24" },
      { step: "Store the target level", hint: "target = 30" },
      { step: "Subtract current from target and print", hint: "target - current gives the gap." },
    ],
    prediction: {
      id: "p-sup-restock",
      title: "Predict the gap",
      language: "javascript",
      code: "let target = 30;\nlet current = 24;\nconsole.log(target - current);",
      answers: ["6"],
      explanation: "30 - 24 = 6. The order quantity is simply the difference between the target and what's already there.",
    },
    starter: {
      python: "current = 24\ntarget = 30\n\n# TODO: how many more boxes are needed? print it\n",
      javascript: "const current = 24;\nconst target = 30;\n\n// TODO: how many more boxes are needed? print it\n",
    },
    expectedOutput: "6",
    hints: [
      "You have current and target. The order size is the difference between them.",
      "Difference means subtraction. Which minus which?",
      "print(target - current) in Python, or console.log(...) in JavaScript.",
    ],
    solution: {
      python: "current = 24\ntarget = 30\nprint(target - current)",
      javascript: "const current = 24;\nconst target = 30;\nconsole.log(target - current);",
    },
    reflection: {
      why: "Subtraction answers 'how far apart are two quantities'. By naming current and target, the gap becomes a simple, readable expression that updates automatically if either number changes.",
      transfer: ["Remaining budget calculations", "Distance remaining to a goal", "Capacity left in a container"],
    },
  },
  {
    id: "sup-discount",
    title: "Loyalty Discount",
    worldId: "supermarket",
    difficulty: "Beginner",
    xp: 80,
    coins: 30,
    concepts: ["Arithmetic", "Percentages"],
    scenario:
      "Members get 10% off their total. A customer's basket totals $200. The register must apply the discount and show the final amount the member pays.",
    scenarioEmoji: "🏷️",
    thinking: [
      {
        q: "10% of 200 is how much?",
        options: ["10", "20", "200"],
        correctIndex: 1,
      },
      {
        q: "After removing 10%, what does the customer pay?",
        options: ["200", "220", "180"],
        correctIndex: 2,
      },
    ],
    decomposition: [
      { step: "Store the original total", hint: "total = 200" },
      { step: "Work out the discount (10% of total)", hint: "10% is total * 0.1, or total // 10." },
      { step: "Subtract the discount and print", hint: "total - discount" },
    ],
    prediction: {
      id: "p-sup-discount",
      title: "Predict the discounted price",
      language: "python",
      code: "total = 200\ndiscount = total * 10 // 100\nprint(total - discount)",
      answers: ["180"],
      explanation: "200 * 10 // 100 = 20 (integer division drops decimals). 200 - 20 = 180. The member pays $180.",
    },
    starter: {
      python: "total = 200\n\n# TODO: apply a 10% discount and print the final price\n",
      javascript: "const total = 200;\n\n// TODO: apply a 10% discount and print the final price\n",
    },
    expectedOutput: "180",
    hints: [
      "A 10% discount removes one tenth of the price. What's one tenth of 200?",
      "Compute the discount first: total * 10 / 100, then subtract it from total.",
      "200 - (200 * 10 / 100) = 180. Make sure you subtract, not add!",
    ],
    solution: {
      python: "total = 200\ndiscount = total * 10 // 100\nprint(total - discount)",
      javascript: "const total = 200;\nconst discount = (total * 10) / 100;\nconsole.log(total - discount);",
    },
    reflection: {
      why: "Percentages are just multiplication by a fraction. Breaking it into 'find the discount, then subtract' mirrors exactly how we think about it as humans — code can read like plain reasoning.",
      transfer: ["Sales tax & tips", "Interest calculations", "Battery or storage remaining"],
    },
  },

  /* ===================== WORLD 2: BANKING ===================== */
  {
    id: "bank-atm",
    title: "ATM Withdrawal",
    worldId: "banking",
    difficulty: "Intermediate",
    xp: 110,
    coins: 40,
    concepts: ["Variables", "Arithmetic", "Order of operations"],
    scenario:
      "A customer's account holds $500. They withdraw $120 at the ATM, and the bank charges a $2 service fee on every withdrawal. The system must print the correct new balance so the account never goes wrong.",
    scenarioEmoji: "💳",
    thinking: [
      {
        q: "What two amounts leave the account?",
        options: ["Only the $120", "$120 withdrawal + $2 fee", "$500"],
        correctIndex: 1,
      },
      {
        q: "What is the new balance?",
        options: ["378", "380", "622"],
        correctIndex: 0,
      },
    ],
    decomposition: [
      { step: "Store the starting balance", hint: "balance = 500" },
      { step: "Subtract the withdrawal amount", hint: "balance - 120" },
      { step: "Also subtract the fee, then print", hint: "...- 2" },
    ],
    prediction: {
      id: "p-bank-atm",
      title: "Predict the balance",
      language: "javascript",
      code: "let balance = 500;\nbalance = balance - 120 - 2;\nconsole.log(balance);",
      answers: ["378"],
      explanation: "500 - 120 - 2 = 378. Each subtraction reduces the balance in turn; order of subtraction among same-sign terms doesn't change the total.",
    },
    starter: {
      python: "balance = 500\nwithdrawal = 120\nfee = 2\n\n# TODO: compute and print the new balance\n",
      javascript: "let balance = 500;\nconst withdrawal = 120;\nconst fee = 2;\n\n// TODO: compute and print the new balance\n",
    },
    expectedOutput: "378",
    hints: [
      "Two things leave the account: the withdrawal AND the fee. Both must be subtracted.",
      "balance - withdrawal - fee, or update balance in two steps.",
      "500 - 120 - 2 = 378. Did you remember to subtract the fee too?",
    ],
    solution: {
      python: "balance = 500\nwithdrawal = 120\nfee = 2\nprint(balance - withdrawal - fee)",
      javascript:
        "let balance = 500;\nconst withdrawal = 120;\nconst fee = 2;\nconsole.log(balance - withdrawal - fee);",
    },
    reflection: {
      why: "A balance is just a variable that changes over time. By subtracting each outgoing amount, we model the real event — and crucially, forgetting the fee would silently corrupt real money.",
      transfer: ["Wallet or budget tracking", "Inventory depletion", "Game health/mana after damage"],
    },
  },
  {
    id: "bank-loan",
    title: "Loan Approval",
    worldId: "banking",
    difficulty: "Intermediate",
    xp: 120,
    coins: 45,
    concepts: ["Conditionals", "AND logic"],
    scenario:
      "A loan officer approves an applicant only when they earn at least $30,000 AND have a credit score of at least 700. An applicant earns $45,000 with a credit score of 720. Should the system print 'Approved' or 'Denied'?",
    scenarioEmoji: "📄",
    thinking: [
      {
        q: "Both rules must be true to approve. Which keyword means 'both'?",
        options: ["or", "and", "not"],
        correctIndex: 1,
      },
      {
        q: "Is 45000 >= 30000 AND 720 >= 700?",
        options: ["Yes — Approved", "No — Denied"],
        correctIndex: 0,
      },
    ],
    decomposition: [
      { step: "Store income and credit score", hint: "income = 45000, credit = 720" },
      { step: "Write a condition combining BOTH checks with AND", hint: "income >= 30000 and credit >= 700" },
      { step: "Print 'Approved' if true, else 'Denied'", hint: "if / else, or a ternary." },
    ],
    prediction: {
      id: "p-bank-loan",
      title: "Predict the decision",
      language: "python",
      code: "income = 45000\ncredit = 720\nif income >= 30000 and credit >= 700:\n    print('Approved')\nelse:\n    print('Denied')",
      answers: ["Approved"],
      explanation: "Both comparisons are True (45000 >= 30000 and 720 >= 700), so the 'and' is True and it prints Approved.",
    },
    starter: {
      python: "income = 45000\ncredit = 720\n\n# TODO: print 'Approved' if income >= 30000 AND credit >= 700, else 'Denied'\n",
      javascript:
        "const income = 45000;\nconst credit = 720;\n\n// TODO: print 'Approved' if income >= 30000 AND credit >= 700, else 'Denied'\n",
    },
    expectedOutput: "Approved",
    hints: [
      "Two conditions must BOTH be true. Which logical operator means 'both at once'?",
      "Use && in JavaScript, and in Python, to join income >= 30000 with credit >= 700.",
      "Wrap it in an if/else so the right word is printed. Mind the exact spelling and capital letters.",
    ],
    solution: {
      python: "income = 45000\ncredit = 720\nif income >= 30000 and credit >= 700:\n    print('Approved')\nelse:\n    print('Denied')",
      javascript:
        "const income = 45000;\nconst credit = 720;\nif (income >= 30000 && credit >= 700) {\n  console.log('Approved');\n} else {\n  console.log('Denied');\n}",
    },
    reflection: {
      why: "An 'and' condition is only true when every part is true — perfect for rules where several requirements must all hold. Flipping one value instantly changes the outcome, which is why we test boundaries.",
      transfer: ["Login checks (username AND password)", "Eligibility rules", "Safety interlocks"],
    },
  },

  /* ===================== WORLD 3: HOSPITAL ===================== */
  {
    id: "hos-fever",
    title: "Fever Detection",
    worldId: "hospital",
    difficulty: "Intermediate",
    xp: 130,
    coins: 50,
    concepts: ["Booleans", "Comparison", "Conditionals"],
    scenario:
      "Triage nurses flag a fever when a patient's temperature is 37.8°C or higher. A patient arrives reading 38.4°C. The system must print 'Fever' when the threshold is met, otherwise 'Normal'.",
    scenarioEmoji: "🌡️",
    thinking: [
      {
        q: "Which comparison means '37.8 or higher'?",
        options: ["temp > 37.8", "temp >= 37.8", "temp < 37.8"],
        correctIndex: 1,
      },
      {
        q: "38.4 is at or above 37.8. What should print?",
        options: ["Normal", "Fever"],
        correctIndex: 1,
      },
    ],
    decomposition: [
      { step: "Store the patient's temperature", hint: "temp = 38.4" },
      { step: "Compare it against 37.8 using >= ", hint: ">= includes the boundary value itself." },
      { step: "Print 'Fever' if true, else 'Normal'", hint: "if / else" },
    ],
    prediction: {
      id: "p-hos-fever",
      title: "Predict the diagnosis",
      language: "javascript",
      code: "const temp = 38.4;\nif (temp >= 37.8) {\n  console.log('Fever');\n} else {\n  console.log('Normal');\n}",
      answers: ["Fever"],
      explanation: "38.4 >= 37.8 is true, so it prints Fever. Using >= (not >) matters at exactly 37.8 — the boundary counts as a fever.",
    },
    starter: {
      python: "temp = 38.4\n\n# TODO: print 'Fever' if temp >= 37.8, else 'Normal'\n",
      javascript: "const temp = 38.4;\n\n// TODO: print 'Fever' if temp >= 37.8, else 'Normal'\n",
    },
    expectedOutput: "Fever",
    hints: [
      "You're comparing a number to a threshold. Which operator means 'greater than or equal'?",
      ">= includes the exact boundary; > would wrongly exclude 37.8.",
      "Choose the word to print with an if/else. Watch the capital F in 'Fever'.",
    ],
    solution: {
      python: "temp = 38.4\nif temp >= 37.8:\n    print('Fever')\nelse:\n    print('Normal')",
      javascript:
        "const temp = 38.4;\nif (temp >= 37.8) {\n  console.log('Fever');\n} else {\n  console.log('Normal');\n}",
    },
    reflection: {
      why: "A threshold turns a continuous measurement into a decision. Picking >= versus > is a deliberate, meaningful choice — at the boundary, the wrong operator gives the wrong medical call.",
      transfer: ["Spam/temperature alerts", "Pass/fail grading cutoffs", "Speed-limit warnings"],
    },
  },
  {
    id: "hos-emergency",
    title: "Emergency Priority",
    worldId: "hospital",
    difficulty: "Advanced",
    xp: 150,
    coins: 60,
    concepts: ["Booleans", "OR logic", "Negation"],
    scenario:
      "A patient is 'Critical' if they are NOT breathing OR NOT conscious — either danger alone is an emergency. A patient comes in breathing normally but is unconscious. Print the priority level: 'Critical' or 'Stable'.",
    scenarioEmoji: "🚑",
    thinking: [
      {
        q: "Which operator means 'either danger is enough'?",
        options: ["and", "or", "not"],
        correctIndex: 1,
      },
      {
        q: "breathing=True, conscious=False. Is NOT conscious? Is it critical?",
        options: ["Yes — Critical", "No — Stable"],
        correctIndex: 0,
      },
    ],
    decomposition: [
      { step: "Store the two vital signs", hint: "breathing = True, conscious = False" },
      { step: "Build the danger test: not breathing OR not conscious", hint: "'not' flips a boolean." },
      { step: "Print 'Critical' if the test is true, else 'Stable'", hint: "if / else" },
    ],
    prediction: {
      id: "p-hos-emergency",
      title: "Predict the priority",
      language: "python",
      code: "breathing = True\nconscious = False\nif (not breathing) or (not conscious):\n    print('Critical')\nelse:\n    print('Stable')",
      answers: ["Critical"],
      explanation: "breathing is True so 'not breathing' is False — but conscious is False so 'not conscious' is True. One True in an 'or' makes the whole thing True → Critical.",
    },
    starter: {
      python: "breathing = True\nconscious = False\n\n# TODO: print 'Critical' if NOT breathing OR NOT conscious, else 'Stable'\n",
      javascript:
        "const breathing = true;\nconst conscious = false;\n\n// TODO: print 'Critical' if NOT breathing OR NOT conscious, else 'Stable'\n",
    },
    expectedOutput: "Critical",
    hints: [
      "Either danger alone is enough. Which operator means 'one or the other (or both)'?",
      "Use 'or' in Python, || in JavaScript. Each side checks the opposite of a vital sign with 'not'/!.",
      "If either (not breathing) or (not conscious) is true, it's Critical. Watch spelling & capitals.",
    ],
    solution: {
      python: "breathing = True\nconscious = False\nif (not breathing) or (not conscious):\n    print('Critical')\nelse:\n    print('Stable')",
      javascript:
        "const breathing = true;\nconst conscious = false;\nif (!breathing || !conscious) {\n  console.log('Critical');\n} else {\n  console.log('Stable');\n}",
    },
    reflection: {
      why: "'or' only needs one true side, so it models emergencies where any single red flag must trigger action. 'not' lets us phrase rules the way clinicians actually think.",
      transfer: ["Fire alarms (smoke OR heat)", "Form validation (any empty field)", "Security alerts"],
    },
  },

  /* ===================== WORLD 4: SCHOOL ===================== */
  {
    id: "sch-average",
    title: "Class Average",
    worldId: "school",
    difficulty: "Intermediate",
    xp: 160,
    coins: 65,
    concepts: ["Loops", "Lists", "Averages"],
    scenario:
      "A teacher has a list of test scores for a student: 70, 85, 90 and 65. She needs the average to decide if the student passes. Doing this by hand for 200 students is impossible — a loop can total them all.",
    scenarioEmoji: "📊",
    thinking: [
      {
        q: "How do you compute an average?",
        options: ["Add all, then divide by the count", "Multiply everything", "Take the largest"],
        correctIndex: 0,
      },
      {
        q: "70+85+90+65 = 310. Divided by 4 scores = ?",
        options: ["77.5", "310", "4"],
        correctIndex: 0,
      },
    ],
    decomposition: [
      { step: "Keep a running total starting at 0", hint: "total = 0" },
      { step: "Loop over each score, adding it to the total", hint: "for score in grades:" },
      { step: "Divide total by the number of scores and print", hint: "total / len(grades)" },
    ],
    prediction: {
      id: "p-sch-average",
      title: "Predict the average",
      language: "javascript",
      code: "const grades = [70, 85, 90, 65];\nlet total = 0;\nfor (const g of grades) {\n  total = total + g;\n}\nconsole.log(total / grades.length);",
      answers: ["77.5"],
      explanation: "The loop adds 70+85+90+65 = 310. grades.length is 4, so 310 / 4 = 77.5.",
    },
    starter: {
      python: "grades = [70, 85, 90, 65]\n\n# TODO: total the grades with a loop, then print the average\n",
      javascript:
        "const grades = [70, 85, 90, 65];\n\n// TODO: total the grades with a loop, then print the average\n",
    },
    expectedOutput: "77.5",
    hints: [
      "An average = sum ÷ count. First you need the sum — what structure repeats an action for each item?",
      "Use a for-loop to add each grade into a running total.",
      "Divide the total by how many grades there are (len(grades) / grades.length), then print.",
    ],
    solution: {
      python: "grades = [70, 85, 90, 65]\ntotal = 0\nfor g in grades:\n    total = total + g\nprint(total / len(grades))",
      javascript:
        "const grades = [70, 85, 90, 65];\nlet total = 0;\nfor (const g of grades) {\n  total += g;\n}\nconsole.log(total / grades.length);",
    },
    reflection: {
      why: "A loop turns 'do this once' into 'do this for every item'. Combined with a running total, it scales from 4 scores to 4 million without changing a line — that's the power of iteration.",
      transfer: ["Averaging sensor readings", "Summing expenses", "Computing ratings"],
    },
  },
  {
    id: "sch-absences",
    title: "Count the Absences",
    worldId: "school",
    difficulty: "Intermediate",
    xp: 150,
    coins: 60,
    concepts: ["Loops", "Conditionals", "Counting"],
    scenario:
      "A week's attendance is recorded as 1 (present) or 0 (absent): [1, 0, 1, 1, 0, 1]. The school emails parents after 2+ absences. Count exactly how many days the student was absent.",
    scenarioEmoji: "📋",
    thinking: [
      {
        q: "What should the program do for each entry?",
        options: ["Add 1 to a counter only when the value is 0", "Print each number", "Sort the list"],
        correctIndex: 0,
      },
      {
        q: "How many zeros are in [1, 0, 1, 1, 0, 1]?",
        options: ["2", "4", "6"],
        correctIndex: 0,
      },
    ],
    decomposition: [
      { step: "Start an absence counter at 0", hint: "absences = 0" },
      { step: "Loop over each day; if it's 0, add 1 to the counter", hint: "if day == 0:" },
      { step: "Print the final counter", hint: "print(absences)" },
    ],
    prediction: {
      id: "p-sch-absences",
      title: "Predict the count",
      language: "python",
      code: "days = [1, 0, 1, 1, 0, 1]\ncount = 0\nfor d in days:\n    if d == 0:\n        count = count + 1\nprint(count)",
      answers: ["2"],
      explanation: "Only the two 0s pass the 'if d == 0' check, so count becomes 2. A counter inside a conditional is the classic way to tally matches.",
    },
    starter: {
      python: "attendance = [1, 0, 1, 1, 0, 1]\n\n# TODO: count the zeros (absences) and print the count\n",
      javascript:
        "const attendance = [1, 0, 1, 1, 0, 1];\n\n// TODO: count the zeros (absences) and print the count\n",
    },
    expectedOutput: "2",
    hints: [
      "You only want to count the absent days. How do you recognise one? (It equals 0.)",
      "Use a loop, and inside it an if-statement that bumps a counter when the day is 0.",
      "== compares (don't use a single =). Print the counter after the loop finishes.",
    ],
    solution: {
      python: "attendance = [1, 0, 1, 1, 0, 1]\ncount = 0\nfor day in attendance:\n    if day == 0:\n        count = count + 1\nprint(count)",
      javascript:
        "const attendance = [1, 0, 1, 1, 0, 1];\nlet count = 0;\nfor (const day of attendance) {\n  if (day === 0) count += 1;\n}\nconsole.log(count);",
    },
    reflection: {
      why: "A counter variable paired with a loop + condition is the universal pattern for 'how many items match my rule?'. It separates 'visiting everything' from 'deciding what counts'.",
      transfer: ["Counting defective products", "Tallying votes", "Logging error occurrences"],
    },
  },

  /* ===================== WORLD 5: TECH STARTUP ===================== */
  {
    id: "start-password",
    title: "Password Validator",
    worldId: "startup",
    difficulty: "Intermediate",
    xp: 170,
    coins: 70,
    concepts: ["String length", "Conditionals"],
    scenario:
      "Your startup's signup form rejects weak passwords. A password is 'Valid' only if it is at least 8 characters long, otherwise 'Weak'. A user typed 'secret123'. Build the check.",
    scenarioEmoji: "🔐",
    thinking: [
      {
        q: "How do you measure how long a string is?",
        options: ["len(password) / password.length", "password + 8", "password[8]"],
        correctIndex: 0,
      },
      {
        q: "'secret123' has 9 characters. Is 9 >= 8?",
        options: ["Yes — Valid", "No — Weak"],
        correctIndex: 0,
      },
    ],
    decomposition: [
      { step: "Store the password string", hint: "password = 'secret123'" },
      { step: "Get its length and compare to 8", hint: "len(password) >= 8" },
      { step: "Print 'Valid' or 'Weak'", hint: "if / else" },
    ],
    prediction: {
      id: "p-start-password",
      title: "Predict the verdict",
      language: "javascript",
      code: "const password = 'secret123';\nif (password.length >= 8) {\n  console.log('Valid');\n} else {\n  console.log('Weak');\n}",
      answers: ["Valid"],
      explanation: "'secret123' has 9 characters. 9 >= 8 is true, so it prints Valid. Measuring length lets code judge text by its size, not just its content.",
    },
    starter: {
      python: "password = 'secret123'\n\n# TODO: print 'Valid' if the password is at least 8 chars, else 'Weak'\n",
      javascript: "const password = 'secret123';\n\n// TODO: print 'Valid' if the password is at least 8 chars, else 'Weak'\n",
    },
    expectedOutput: "Valid",
    hints: [
      "You need the number of characters in the text. Which function/property gives a string's length?",
      "len(password) in Python, password.length in JavaScript.",
      "Compare that length to 8 with >=, then print the right word. Mind capitals.",
    ],
    solution: {
      python: "password = 'secret123'\nif len(password) >= 8:\n    print('Valid')\nelse:\n    print('Weak')",
      javascript:
        "const password = 'secret123';\nif (password.length >= 8) {\n  console.log('Valid');\n} else {\n  console.log('Weak');\n}",
    },
    reflection: {
      why: "Strings carry a length we can inspect, turning a fuzzy idea like 'is this password good enough?' into a precise, testable rule. Every signup form is built from checks like this.",
      transfer: ["Username rules", "Phone-number formatting", "Tweet/message limits"],
    },
  },
  {
    id: "start-greeting",
    title: "Personalised Welcome",
    worldId: "startup",
    difficulty: "Advanced",
    xp: 180,
    coins: 75,
    concepts: ["Objects/Dictionaries", "String interpolation"],
    scenario:
      "The dashboard greets each logged-in user by name and role. User data arrives as an object/dictionary: name is 'Ada', role is 'Engineer'. Compose and print exactly: Welcome, Ada! Role: Engineer",
    scenarioEmoji: "👋",
    thinking: [
      {
        q: "How do you reach a value stored inside an object/dict?",
        options: ["user['name'] / user.name", "user + name", "name(user)"],
        correctIndex: 0,
      },
      {
        q: "What should the final line of output be, exactly?",
        options: ["Welcome, Ada! Role: Engineer", "Ada Engineer", "Hello"],
        correctIndex: 0,
      },
    ],
    decomposition: [
      { step: "Store the user as an object/dict with name and role", hint: "{'name':'Ada','role':'Engineer'}" },
      { step: "Pull out the name and role values", hint: "user['name'], user['role']" },
      { step: "Combine them into one string and print — match the format exactly", hint: "Watch the comma, space and colon." },
    ],
    prediction: {
      id: "p-start-greeting",
      title: "Predict the greeting",
      language: "python",
      code: "user = {'name': 'Ada', 'role': 'Engineer'}\nprint('Welcome, ' + user['name'] + '! Role: ' + user['role'])",
      answers: ["Welcome, Ada! Role: Engineer"],
      explanation: "We read name ('Ada') and role ('Engineer') out of the dictionary and join them with the fixed text around them, producing the exact greeting.",
    },
    starter: {
      python: "user = {'name': 'Ada', 'role': 'Engineer'}\n\n# TODO: print: Welcome, Ada! Role: Engineer\n",
      javascript: "const user = { name: 'Ada', role: 'Engineer' };\n\n// TODO: print: Welcome, Ada! Role: Engineer\n",
    },
    expectedOutput: "Welcome, Ada! Role: Engineer",
    hints: [
      "The values you need live inside the user object/dict. How do you read a value out by its key?",
      "user['name'] / user.name gives 'Ada'. Do the same for role.",
      "Join the fixed words with the values using + (or f-strings / template strings). Match punctuation exactly: comma, space, exclamation, colon, space.",
    ],
    solution: {
      python: "user = {'name': 'Ada', 'role': 'Engineer'}\nprint('Welcome, ' + user['name'] + '! Role: ' + user['role'])",
      javascript:
        "const user = { name: 'Ada', role: 'Engineer' };\nconsole.log('Welcome, ' + user.name + '! Role: ' + user.role);",
    },
    reflection: {
      why: "Objects/dictionaries bundle related data under named keys, and string interpolation lets us drop those values into a sentence. This is exactly how real apps build personalised, dynamic text.",
      transfer: ["Email templates", "Receipt/invoice formatting", "Notification messages"],
    },
  },

  /* ===================== WORLD 6: SMART FARMING ===================== */
  {
    id: "farm-hive",
    title: "Hive Temperature Watch",
    worldId: "farm",
    difficulty: "Advanced",
    xp: 200,
    coins: 90,
    concepts: ["Loops", "Thresholds", "Counting"],
    scenario:
      "Beehive sensors report hourly temperature readings: [35, 36, 38, 35]. The safe maximum is 37°. The system must count how many readings exceed the safe limit so a farmer knows if the hive is overheating.",
    scenarioEmoji: "🐝",
    thinking: [
      {
        q: "What counts as 'too hot' for one reading?",
        options: ["reading > 37", "reading == 35", "reading < 37"],
        correctIndex: 0,
      },
      {
        q: "In [35, 36, 38, 35], how many readings are above 37?",
        options: ["1", "2", "4"],
        correctIndex: 0,
      },
    ],
    decomposition: [
      { step: "Start an alert counter at 0", hint: "alerts = 0" },
      { step: "Loop over readings; if a reading > 37, increment", hint: "if reading > 37:" },
      { step: "Print how many alerts fired", hint: "print(alerts)" },
    ],
    prediction: {
      id: "p-farm-hive",
      title: "Predict the alert count",
      language: "python",
      code: "readings = [35, 36, 38, 35]\nalerts = 0\nfor r in readings:\n    if r > 37:\n        alerts = alerts + 1\nprint(alerts)",
      answers: ["1"],
      explanation: "Only 38 is greater than 37, so alerts becomes 1. This counter-plus-condition pattern turns raw sensor data into a single meaningful number.",
    },
    starter: {
      python: "readings = [35, 36, 38, 35]\n\n# TODO: count readings above 37 and print the count\n",
      javascript: "const readings = [35, 36, 38, 35];\n\n// TODO: count readings above 37 and print the count\n",
    },
    expectedOutput: "1",
    hints: [
      "You're counting readings that break the rule. What's the rule for a single reading? (> 37)",
      "Loop through readings; inside, bump a counter when reading > 37.",
      "Print the counter at the end. Use > not >=, and remember == vs =.",
    ],
    solution: {
      python: "readings = [35, 36, 38, 35]\nalerts = 0\nfor r in readings:\n    if r > 37:\n        alerts = alerts + 1\nprint(alerts)",
      javascript:
        "const readings = [35, 36, 38, 35];\nlet alerts = 0;\nfor (const r of readings) {\n  if (r > 37) alerts += 1;\n}\nconsole.log(alerts);",
    },
    reflection: {
      why: "IoT systems reduce floods of sensor data to decisions by counting threshold breaches. The loop visits every reading; the condition decides what matters — separating exploration from judgement.",
      transfer: ["Server load alerts", "Air-quality monitoring", "Stock anomaly detection"],
    },
  },
  {
    id: "farm-irrigation",
    title: "Auto-Irrigation",
    worldId: "farm",
    difficulty: "Intermediate",
    xp: 190,
    coins: 80,
    concepts: ["Conditionals", "Thresholds", "Automation"],
    scenario:
      "A soil-moisture sensor reads 25%. Crops need watering whenever moisture drops below 30%, otherwise they're fine. Print 'Watering' to trigger the pumps, or 'OK' to leave them off.",
    scenarioEmoji: "💧",
    thinking: [
      {
        q: "Which comparison triggers watering (moisture under 30)?",
        options: ["moisture < 30", "moisture > 30", "moisture == 30"],
        correctIndex: 0,
      },
      {
        q: "25 is below 30. What should print?",
        options: ["Watering", "OK"],
        correctIndex: 0,
      },
    ],
    decomposition: [
      { step: "Store the moisture reading", hint: "moisture = 25" },
      { step: "If moisture < 30 it's too dry", hint: "below the threshold" },
      { step: "Print 'Watering' or 'OK'", hint: "if / else" },
    ],
    prediction: {
      id: "p-farm-irrigation",
      title: "Predict the action",
      language: "javascript",
      code: "const moisture = 25;\nif (moisture < 30) {\n  console.log('Watering');\n} else {\n  console.log('OK');\n}",
      answers: ["Watering"],
      explanation: "25 < 30 is true, so the pumps turn on and it prints Watering. Automating this threshold check is how smart farms run without a human watching every sensor.",
    },
    starter: {
      python: "moisture = 25\n\n# TODO: print 'Watering' if moisture < 30, else 'OK'\n",
      javascript: "const moisture = 25;\n\n// TODO: print 'Watering' if moisture < 30, else 'OK'\n",
    },
    expectedOutput: "Watering",
    hints: [
      "You're checking if the soil is too dry. Which comparison means 'less than the threshold'?",
      "moisture < 30 means dry enough to water.",
      "Print 'Watering' in the true branch, 'OK' otherwise. Match the spelling exactly.",
    ],
    solution: {
      python: "moisture = 25\nif moisture < 30:\n    print('Watering')\nelse:\n    print('OK')",
      javascript:
        "const moisture = 25;\nif (moisture < 30) {\n  console.log('Watering');\n} else {\n  console.log('OK');\n}",
    },
    reflection: {
      why: "A single comparison against a threshold turns a raw number into a real-world action — switching on a pump. This is the bridge between sensing and acting in any automated system.",
      transfer: ["Thermostat heating/cooling", "Auto-refill systems", "Battery low-power mode"],
    },
  },
];

export function getWorld(id: string): World | undefined {
  return WORLDS.find((w) => w.id === id);
}

export function missionsForWorld(worldId: string): Mission[] {
  return MISSIONS.filter((m) => m.worldId === worldId);
}

export function getMission(id: string): Mission | undefined {
  return MISSIONS.find((m) => m.id === id);
}

export const ALL_PREDICTIONS = MISSIONS.map((m) => m.prediction);
