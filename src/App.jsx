import { useState, useEffect } from "react";

const STORAGE_KEY = "pool-checklist-progress";

const sections = [
  {
    id: "shell00",
    label: "Shell 00",
    color: "#00ff9d",
    emoji: "🐚",
    description: "Unix basics",
    items: [
      "ex00 — Create files with specific permissions using touch/chmod",
      "ex01 — Print 'Z' using a single command",
      "ex02 — Create a file with specific timestamp",
      "ex03 — List of allowed system calls in a file",
      "ex04 — git-related: create a .gitconfig file",
      "ex05 — Create a script to list files with specific format",
      "ex06 — ft_boolean — true/false file logic",
      "ex07 — Print the MAC address of the machine",
      "ex08 — Print all environment variables, one per line",
      "ex09 — Create a patch / diff file",
    ],
  },
  {
    id: "shell01",
    label: "Shell 01",
    color: "#00d4ff",
    emoji: "🐚",
    description: "Advanced shell scripting",
    items: [
      "ex01 — Print group members using a script",
      "ex02 — ft_countdown — count down from 42 to 0",
      "ex03 — ft_suite — print Fibonacci sequence",
      "ex04 — ft_calc — basic calculator in shell",
      "ex05 — ft_rstr — reverse a string",
      "ex06 — Print MAC addresses (advanced)",
      "ex07 — ft_display_file — display file using cat restrictions",
      "ex08 — Print list of users with UID > 500",
    ],
  },
  {
    id: "c00",
    label: "C00",
    color: "#ff6b6b",
    emoji: "⚡",
    description: "Intro to C — output & display",
    items: [
      "ex00 — ft_putchar: write a single char",
      "ex01 — ft_print_alphabet: print a to z",
      "ex02 — ft_print_reverse_alphabet: print z to a",
      "ex03 — ft_print_numbers: print 0 to 9",
      "ex04 — ft_is_negative: print N or P based on sign",
      "ex05 — ft_print_comb: print all 3-digit combos (0-9)",
      "ex06 — ft_print_comb2: print all pairs of 2 different digits",
      "ex07 — ft_putnbr: print an integer",
      "ex08 — ft_print_combn: print all n-digit combos",
    ],
  },
  {
    id: "c01",
    label: "C01",
    color: "#ffa94d",
    emoji: "👆",
    description: "Pointers",
    items: [
      "ex00 — ft_ft: store 42 into an int using pointer",
      "ex01 — ft_ultimate_ft: pointer to pointer to ... to int",
      "ex02 — ft_swap: swap two ints via pointers",
      "ex03 — ft_div_mod: divide and store via pointers",
      "ex04 — ft_ultimate_div_mod: divide & mod with double pointers",
      "ex05 — ft_putstr: print a string char by char",
      "ex06 — ft_strlen: return length of a string",
      "ex07 — ft_rev_int_tab: reverse an int array",
      "ex08 — ft_sort_int_tab: sort an int array",
    ],
  },
  {
    id: "c02",
    label: "C02",
    color: "#ffd43b",
    emoji: "🔤",
    description: "Strings & Arrays",
    items: [
      "ex00 — ft_strcpy: copy a string",
      "ex01 — ft_strncpy: copy n chars of a string",
      "ex02 — ft_str_is_alpha: check if string is all alpha",
      "ex03 — ft_str_is_numeric: check if string is all numeric",
      "ex04 — ft_str_is_lowercase: check all lowercase",
      "ex05 — ft_str_is_uppercase: check all uppercase",
      "ex06 — ft_str_is_printable: check all printable",
      "ex07 — ft_strupcase: convert to uppercase",
      "ex08 — ft_strlowcase: convert to lowercase",
      "ex09 — ft_strcapitalize: capitalize words",
      "ex10 — ft_strlcpy: safe copy with size limit",
      "ex11 — ft_putstr_non_printable: print hex for non-printable chars",
      "ex12 — ft_print_memory: hex dump of memory",
    ],
  },
  {
    id: "c03",
    label: "C03",
    color: "#69db7c",
    emoji: "🔀",
    description: "String manipulation",
    items: [
      "ex00 — ft_strcmp: compare two strings",
      "ex01 — ft_strncmp: compare n chars of two strings",
      "ex02 — ft_strcat: concatenate two strings",
      "ex03 — ft_strncat: concatenate n chars",
      "ex04 — ft_strstr: find a substring",
      "ex05 — ft_strlcat: safe concatenation",
    ],
  },
  {
    id: "c04",
    label: "C04",
    color: "#4dabf7",
    emoji: "🔢",
    description: "Numbers & bases",
    items: [
      "ex00 — ft_strlen: string length (again, cleanly)",
      "ex01 — ft_putstr: print a string",
      "ex02 — ft_putnbr: print a number",
      "ex03 — ft_atoi: convert string to integer",
      "ex04 — ft_putnbr_base: print number in given base",
      "ex05 — ft_atoi_base: convert string in base to int",
    ],
  },
  {
    id: "c05",
    label: "C05",
    color: "#da77f2",
    emoji: "🔄",
    description: "Recursion & math",
    items: [
      "ex00 — ft_iterative_factorial: factorial iteratively",
      "ex01 — ft_recursive_factorial: factorial recursively",
      "ex02 — ft_iterative_power: power iteratively",
      "ex03 — ft_recursive_power: power recursively",
      "ex04 — ft_fibonacci: nth fibonacci number",
      "ex05 — ft_sqrt: integer square root",
      "ex06 — ft_is_prime: check if number is prime",
      "ex07 — ft_find_next_prime: find next prime number",
      "ex08 — ft_ten_queens_puzzle: solve 10 queens problem",
    ],
  },
  {
    id: "c06",
    label: "C06",
    color: "#f783ac",
    emoji: "📋",
    description: "argc & argv",
    items: [
      "ex00 — ft_print_program_name: print argv[0]",
      "ex01 — ft_print_params: print all args one per line",
      "ex02 — ft_rev_params: print args in reverse",
      "ex03 — ft_sort_params: print args sorted",
    ],
  },
  {
    id: "c07",
    label: "C07",
    color: "#ff8787",
    emoji: "🧠",
    description: "Memory allocation (malloc)",
    items: [
      "ex00 — ft_strdup: duplicate a string with malloc",
      "ex01 — ft_range: return malloc'd array of int range",
      "ex02 — ft_ultimate_range: range into a pointer param",
      "ex03 — ft_strjoin: join array of strings with separator",
      "ex04 — ft_convert_base: convert number between bases",
      "ex05 — ft_split: split string by delimiters",
    ],
  },
  {
    id: "c08",
    label: "C08",
    color: "#63e6be",
    emoji: "📦",
    description: "Headers & structs",
    items: [
      "ex00 — ft.h: write a header with all required prototypes",
      "ex01 — ft_boolean.h: macros for true/false/bool/abs/swap",
      "ex02 — ft_abs.h: macro for absolute value",
      "ex03 — ft_point.h: struct for x/y point",
      "ex04 — ft_strs_to_tab: string array to struct array",
      "ex05 — ft_show_tab: print struct tab",
    ],
  },
  {
    id: "c09",
    label: "C09",
    color: "#ffa8a8",
    emoji: "🛠️",
    description: "Makefiles & libraries",
    items: [
      "ex00 — libft.a: write a Makefile to build a static library",
      "ex01 — Makefile with all, clean, fclean, re rules",
      "ex02 — ft_split: implement ft_split (advanced)",
    ],
  },
  {
    id: "exams",
    label: "Exam Pool",
    color: "#ffe066",
    emoji: "🎓",
    description: "Practice these repeatedly!",
    items: [
      "only_z — print only 'z' chars from string",
      "aff_a — print only 'a' chars",
      "even — print even numbers",
      "odd — print odd numbers",
      "putstr — print a string",
      "swap_cases — swap upper/lowercase",
      "print_even / print_odd — from array",
      "ft_strlen — string length",
      "ft_strcmp — string compare",
      "ft_strcpy — string copy",
      "ft_strrev — reverse a string",
      "ft_swap — swap two ints",
      "ft_atoi — string to int",
      "ft_putnbr — print a number",
      "ft_add / ft_sub / ft_mul / ft_div — math ops",
      "ft_inc / ft_dec — increment/decrement",
      "occ_a — count occurrences of 'a'",
      "maff_alpha / maff_revalpha — print alpha variations",
    ],
  },
  {
    id: "rush",
    label: "Rush Projects",
    color: "#ff6b6b",
    emoji: "🚀",
    description: "Team weekend projects",
    items: [
      "Rush00 — Print a rectangle with corners/borders using args (team project)",
      "Rush01 — Number to words converter (0 to 999999)",
      "Rush02 — Number dictionary / word problem",
      "BSQ — Big Square: find largest square in a map file",
    ],
  },
  {
    id: "meta",
    label: "Meta Skills",
    color: "#a9e34b",
    emoji: "🧭",
    description: "Things that will make or break you",
    items: [
      "Understand the Norminette rules (max 25 lines/function, no for loops, etc.)",
      "Set up Git and push to vogsphere every single day",
      "Do peer evaluations (be generous and do many!)",
      "Practice exam exercises every few days — they repeat!",
      "Understand write() — you use it everywhere instead of printf",
      "Know how to use gcc to compile and test your code",
      "Learn to read error messages from Moulinette",
      "Handle edge cases: NULL, empty strings, negative numbers",
      "Use the 42 norm: no global vars, no for loops, correct header format",
      "Log enough hours — being on campus matters for selection",
    ],
  },
];

export default function PoolChecklist() {
  const [checked, setChecked] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [activeSection, setActiveSection] = useState(null);
  const [filter, setFilter] = useState("all");

  // Prevent multiple alerts for quota exceeded
  const quotaAlertedRef = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch (e) {
      if (
        e instanceof DOMException &&
        (e.name === "QuotaExceededError" ||
          e.name === "NS_ERROR_DOM_QUOTA_REACHED") &&
        !quotaAlertedRef[0]
      ) {
        alert(
          "Local storage quota exceeded! Progress will not be saved until space is freed.",
        );
        quotaAlertedRef[1](true);
      }
    }
  }, [checked, quotaAlertedRef]);

  const toggle = (key) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const totalItems = sections.reduce((acc, s) => acc + s.items.length, 0);
  const totalChecked = Object.values(checked).filter(Boolean).length;
  const progress = Math.round((totalChecked / totalItems) * 100);

  const getProgress = (section) => {
    const done = section.items.filter(
      (_, i) => checked[`${section.id}-${i}`],
    ).length;
    return { done, total: section.items.length };
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a0f",
        fontFamily: "'Courier New', monospace",
        color: "#e0e0e0",
        padding: "0",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #0d0d1a 0%, #1a0d2e 100%)",
          borderBottom: "1px solid #222",
          padding: "32px 24px 24px",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 12,
              marginBottom: 4,
            }}
          >
            <span
              style={{
                fontSize: 11,
                letterSpacing: 4,
                color: "#666",
                textTransform: "uppercase",
              }}
            >
              1337 POOL
            </span>
            <span style={{ fontSize: 11, color: "#333" }}>|</span>
            <span style={{ fontSize: 11, letterSpacing: 2, color: "#444" }}>
              DOMINATION CHECKLIST
            </span>
          </div>
          <h1
            style={{
              fontSize: 28,
              fontWeight: "bold",
              margin: "0 0 16px",
              background: "linear-gradient(90deg, #00ff9d, #00d4ff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: -1,
            }}
          >
            Pool Master Plan 🏊
          </h1>

          {/* Global progress bar */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                flex: 1,
                height: 6,
                background: "#1a1a2e",
                borderRadius: 3,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${progress}%`,
                  background: "linear-gradient(90deg, #00ff9d, #00d4ff)",
                  borderRadius: 3,
                  transition: "width 0.4s ease",
                }}
              />
            </div>
            <span style={{ fontSize: 12, color: "#00ff9d", minWidth: 80 }}>
              {totalChecked}/{totalItems} ({progress}%)
            </span>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "24px 16px" }}>
        {/* Week plan banner */}
        <div
          style={{
            background: "#0f0f1e",
            border: "1px solid #1e1e3a",
            borderRadius: 8,
            padding: "16px 20px",
            marginBottom: 24,
            display: "flex",
            gap: 20,
            flexWrap: "wrap",
          }}
        >
          {[
            {
              week: "Week 1",
              focus: "Shell 00 + Shell 01 + C00 + C01",
              color: "#00ff9d",
            },
            {
              week: "Week 2",
              focus: "C02 + C03 + C04 + Exam practice",
              color: "#00d4ff",
            },
            {
              week: "Week 3",
              focus: "C05 + C06 + C07 + Rush 00",
              color: "#ffa94d",
            },
            {
              week: "Week 4",
              focus: "C08 + C09 + BSQ + More exams",
              color: "#da77f2",
            },
            {
              week: "Week 5",
              focus: "Review all, peer evals, final exam",
              color: "#ffd43b",
            },
          ].map((w) => (
            <div key={w.week} style={{ flex: "1 1 140px" }}>
              <div
                style={{
                  fontSize: 10,
                  color: w.color,
                  letterSpacing: 2,
                  marginBottom: 2,
                }}
              >
                {w.week.toUpperCase()}
              </div>
              <div style={{ fontSize: 11, color: "#888", lineHeight: 1.4 }}>
                {w.focus}
              </div>
            </div>
          ))}
        </div>

        {/* Sections */}
        {sections.map((section) => {
          const { done, total } = getProgress(section);
          const pct = Math.round((done / total) * 100);
          const isOpen = activeSection === section.id;

          return (
            <div
              key={section.id}
              style={{
                marginBottom: 12,
                border: `1px solid ${isOpen ? section.color + "44" : "#1a1a2e"}`,
                borderRadius: 8,
                overflow: "hidden",
                transition: "border-color 0.2s",
              }}
            >
              {/* Section header */}
              <div
                onClick={() => setActiveSection(isOpen ? null : section.id)}
                style={{
                  background: isOpen ? "#0f0f1e" : "#0a0a14",
                  padding: "14px 20px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  userSelect: "none",
                }}
              >
                <span style={{ fontSize: 18 }}>{section.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: "bold",
                        color: section.color,
                        letterSpacing: 1,
                      }}
                    >
                      {section.label}
                    </span>
                    <span style={{ fontSize: 11, color: "#555" }}>—</span>
                    <span style={{ fontSize: 11, color: "#666" }}>
                      {section.description}
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      marginTop: 6,
                    }}
                  >
                    <div
                      style={{
                        width: 100,
                        height: 3,
                        background: "#1a1a2e",
                        borderRadius: 2,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: `${pct}%`,
                          background: section.color,
                          borderRadius: 2,
                          transition: "width 0.3s",
                        }}
                      />
                    </div>
                    <span style={{ fontSize: 10, color: "#555" }}>
                      {done}/{total}
                    </span>
                  </div>
                </div>
                <span
                  style={{
                    fontSize: 11,
                    color: "#444",
                    transition: "transform 0.2s",
                    transform: isOpen ? "rotate(90deg)" : "none",
                  }}
                >
                  ▶
                </span>
              </div>

              {/* Items */}
              {isOpen && (
                <div style={{ background: "#080810", padding: "8px 0" }}>
                  {section.items.map((item, i) => {
                    const key = `${section.id}-${i}`;
                    const isDone = checked[key];
                    return (
                      <div
                        key={key}
                        onClick={() => toggle(key)}
                        style={{
                          padding: "10px 20px 10px 20px",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 12,
                          borderLeft: isDone
                            ? `2px solid ${section.color}`
                            : "2px solid transparent",
                          transition: "all 0.15s",
                          background: isDone ? "#0d1a0d" : "transparent",
                        }}
                      >
                        <div
                          style={{
                            width: 16,
                            height: 16,
                            border: `1px solid ${isDone ? section.color : "#333"}`,
                            borderRadius: 3,
                            flexShrink: 0,
                            marginTop: 1,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            background: isDone
                              ? section.color + "22"
                              : "transparent",
                            transition: "all 0.15s",
                          }}
                        >
                          {isDone && (
                            <span
                              style={{
                                color: section.color,
                                fontSize: 10,
                                lineHeight: 1,
                              }}
                            >
                              ✓
                            </span>
                          )}
                        </div>
                        <span
                          style={{
                            fontSize: 12,
                            color: isDone ? "#555" : "#aaa",
                            textDecoration: isDone ? "line-through" : "none",
                            lineHeight: 1.5,
                            transition: "all 0.15s",
                          }}
                        >
                          {item}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {/* Footer tip */}
        <div
          style={{
            marginTop: 24,
            padding: "16px 20px",
            background: "#0a0f0a",
            border: "1px solid #1a2e1a",
            borderRadius: 8,
            fontSize: 11,
            color: "#556655",
            lineHeight: 1.7,
          }}
        >
          <span style={{ color: "#00ff9d" }}>// PRO TIP: </span>
          The exam exercises repeat — practicing ft_strlen, ft_strcmp, ft_atoi,
          ft_putnbr and ft_strcpy until you can write them in your sleep is
          probably the highest ROI thing you can do. Also: do LOTS of peer
          evaluations. The bocal watches.
        </div>
      </div>
    </div>
  );
}
