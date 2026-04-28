import { useState, useEffect } from "react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const FULL_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const PILLARS = {
  faith: { label: "Faith", icon: "✝", color: "#c9a84c", bg: "rgba(201,168,76,0.08)" },
  body: { label: "Body", icon: "⚡", color: "#e05a5a", bg: "rgba(224,90,90,0.08)" },
  mind: { label: "Mind", icon: "🎯", color: "#5ab4e0", bg: "rgba(90,180,224,0.08)" },
  relationship: { label: "Relationship", icon: "❤", color: "#c45ae0", bg: "rgba(196,90,224,0.08)" },
};

const SCHEDULE = {
  Monday: {
    faith: ["Wake 6:00 AM", "Bible reading – Proverbs (1 chapter)", "Prayer (15 mins)"],
    body: ["Morning movement – pushups / stretch (10 min)", "Soccer 8–10 PM"],
    mind: ["Deep focus first 90 mins at work", "Speak once in a meeting today"],
    relationship: [],
  },
  Tuesday: {
    faith: ["Wake 6:00 AM", "Bible reading – Proverbs (1 chapter)", "Prayer (15 mins)"],
    body: ["Morning movement (10 min)", "Home workout – pushups / squats / abs (35 min)", "Walking pad 15 min"],
    mind: ["Deep focus first 90 mins at work", "Evening study block 7–8 PM (certificate)"],
    relationship: ["Quality time with GF (after 8 PM – no phones)"],
  },
  Wednesday: {
    faith: ["Wake 6:00 AM", "Bible reading – Proverbs (1 chapter)", "Prayer (15 mins)"],
    body: ["Morning movement (10 min)", "Light walk or active recovery (20 min)"],
    mind: ["Deep focus first 90 mins at work", "Evening study block 7–8 PM (certificate)"],
    relationship: [],
  },
  Thursday: {
    faith: ["Wake 6:00 AM", "Bible reading – Proverbs (1 chapter)", "Prayer (15 mins)"],
    body: ["Morning movement (10 min)", "Soccer 8–10 PM"],
    mind: ["Deep focus first 90 mins at work", "Speak once in a meeting today"],
    relationship: [],
  },
  Friday: {
    faith: ["Wake 6:00 AM", "Bible reading – Proverbs (1 chapter)", "Prayer (15 mins)"],
    body: ["Morning movement (10 min)", "Home workout – pushups / squats / abs (35 min)", "Walking pad 15 min"],
    mind: ["Deep focus first 90 mins at work", "Evening study block 7–8 PM (certificate)"],
    relationship: ["Quality time with GF (after 8 PM – no phones)"],
  },
  Saturday: {
    faith: ["Bible reading – Proverbs (1 chapter)", "Longer prayer / reflection (20 min)"],
    body: ["Optional: full body workout OR long walk (30+ min)"],
    mind: ["Review the week – what can I improve?", "Optional extra study / skill sharpening"],
    relationship: ["Saturday outing or intentional time with GF"],
  },
  Sunday: {
    faith: ["Sunday longer Bible session (Matthew or Psalms)", "Journal: What did I learn? What must I apply?", "Prepare heart for the week ahead"],
    body: ["Rest – no formal workout", "Light stretch if needed"],
    mind: ["Plan your week (15 min) – write down your top 3 goals"],
    relationship: ["Family / GF connection time"],
  },
};

const DISCIPLINE_RULES = [
  "No zero days — even 5 minutes counts",
  "Stack habits: Bible → Movement → same time daily",
  "Lay out clothes the night before",
  "Protect your sleep — in bed by 10:30 PM",
  "Speak at least once in every meeting",
  "You are either growing or falling behind",
];

function getWeekKey() {
  const now = new Date();
  const jan1 = new Date(now.getFullYear(), 0, 1);
  const week = Math.ceil(((now - jan1) / 86400000 + jan1.getDay() + 1) / 7);
  return `${now.getFullYear()}-W${week}`;
}

function getTodayIndex() {
  const d = new Date().getDay();
  return d === 0 ? 6 : d - 1;
}

export default function App() {
  const [selectedDay, setSelectedDay] = useState(getTodayIndex());
  const [checked, setChecked] = useState({});
  const [weekKey] = useState(getWeekKey());
  const [loaded, setLoaded] = useState(false);
  const [showRules, setShowRules] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(`habits-${weekKey}`);
    if (saved) setChecked(JSON.parse(saved));
    setLoaded(true);
  }, [weekKey]);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(`habits-${weekKey}`, JSON.stringify(checked));
  }, [checked, weekKey, loaded]);

  const toggleHabit = (day, pillar, idx) => {
    const key = `${day}-${pillar}-${idx}`;
    setChecked(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const dayName = FULL_DAYS[selectedDay];
  const daySchedule = SCHEDULE[dayName];

  const getDayCompletion = (dayIdx) => {
    const dName = FULL_DAYS[dayIdx];
    const sched = SCHEDULE[dName];
    let total = 0, done = 0;
    Object.entries(sched).forEach(([pillar, habits]) => {
      habits.forEach((_, i) => {
        total++;
        if (checked[`${dName}-${pillar}-${i}`]) done++;
      });
    });
    return total === 0 ? 0 : Math.round((done / total) * 100);
  };

  const todayCompletion = getDayCompletion(selectedDay);
  const weeklyStreak = FULL_DAYS.filter((_, i) => getDayCompletion(i) >= 80).length;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      color: "#e8e4d9",
      fontFamily: "'Georgia', serif",
      padding: "0",
      maxWidth: "480px",
      margin: "0 auto",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0f0f1a 0%, #16111a 100%)",
        borderBottom: "1px solid #1e1e2e",
        padding: "24px 20px 20px",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          background: "radial-gradient(ellipse at top left, rgba(201,168,76,0.06) 0%, transparent 60%)",
          pointerEvents: "none",
        }} />
        <div style={{ position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
            <span style={{ fontSize: "22px" }}>🔥</span>
            <h1 style={{
              margin: 0,
              fontSize: "22px",
              fontWeight: "700",
              letterSpacing: "0.04em",
              color: "#c9a84c",
              textTransform: "uppercase",
            }}>Level Up Routine</h1>
          </div>
          <p style={{ margin: "0 0 16px 0", color: "#666", fontSize: "13px", letterSpacing: "0.05em" }}>
            90-DAY TRANSFORMATION TRACKER
          </p>
          <div style={{ display: "flex", gap: "12px" }}>
            {[
              { label: "Today", value: `${todayCompletion}%`, color: todayCompletion >= 80 ? "#5ae05a" : todayCompletion >= 50 ? "#c9a84c" : "#e05a5a" },
              { label: "Days Complete", value: `${weeklyStreak}/7`, color: "#5ab4e0" },
            ].map(s => (
              <div key={s.label} style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid #222",
                borderRadius: "8px",
                padding: "8px 14px",
                flex: 1,
              }}>
                <div style={{ fontSize: "20px", fontWeight: "700", color: s.color }}>{s.value}</div>
                <div style={{ fontSize: "11px", color: "#555", letterSpacing: "0.06em", textTransform: "uppercase" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Day Selector */}
      <div style={{ padding: "16px 20px 0", background: "#0a0a0f" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "6px" }}>
          {DAYS.map((d, i) => {
            const pct = getDayCompletion(i);
            const isSelected = i === selectedDay;
            const isToday = i === getTodayIndex();
            return (
              <button key={d} onClick={() => setSelectedDay(i)} style={{
                background: isSelected ? "#c9a84c" : "rgba(255,255,255,0.04)",
                border: isToday && !isSelected ? "1px solid #c9a84c44" : "1px solid #1a1a2e",
                borderRadius: "10px",
                padding: "8px 4px",
                cursor: "pointer",
                transition: "all 0.15s",
              }}>
                <div style={{
                  fontSize: "11px",
                  fontWeight: "600",
                  color: isSelected ? "#0a0a0f" : isToday ? "#c9a84c" : "#666",
                  letterSpacing: "0.04em",
                  marginBottom: "4px",
                }}>{d}</div>
                <div style={{ height: "3px", background: isSelected ? "rgba(0,0,0,0.2)" : "#111", borderRadius: "2px", overflow: "hidden" }}>
                  <div style={{
                    height: "100%",
                    width: `${pct}%`,
                    background: isSelected ? "#0a0a0f" : pct >= 80 ? "#5ae05a" : pct >= 50 ? "#c9a84c" : "#333",
                    borderRadius: "2px",
                    transition: "width 0.3s",
                  }} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Day label + progress */}
      <div style={{ padding: "16px 20px 0" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
          <h2 style={{ margin: 0, fontSize: "20px", color: "#e8e4d9", fontWeight: "700" }}>
            {dayName}
            {getTodayIndex() === selectedDay && (
              <span style={{ fontSize: "11px", color: "#c9a84c", marginLeft: "10px", letterSpacing: "0.08em" }}>TODAY</span>
            )}
          </h2>
          <span style={{ fontSize: "13px", color: todayCompletion >= 80 ? "#5ae05a" : "#666" }}>
            {todayCompletion}% complete
          </span>
        </div>
        <div style={{ height: "4px", background: "#1a1a2e", borderRadius: "4px", marginTop: "8px", overflow: "hidden" }}>
          <div style={{
            height: "100%",
            width: `${getDayCompletion(selectedDay)}%`,
            background: "linear-gradient(90deg, #c9a84c, #e0c96c)",
            borderRadius: "4px",
            transition: "width 0.4s ease",
          }} />
        </div>
      </div>

      {/* Pillars */}
      <div style={{ padding: "16px 20px", display: "flex", flexDirection: "column", gap: "14px" }}>
        {Object.entries(PILLARS).map(([key, pillar]) => {
          const habits = daySchedule[key];
          if (!habits || habits.length === 0) return null;
          const doneCount = habits.filter((_, i) => checked[`${dayName}-${key}-${i}`]).length;
          return (
            <div key={key} style={{
              background: pillar.bg,
              border: `1px solid ${pillar.color}22`,
              borderRadius: "14px",
              overflow: "hidden",
            }}>
              <div style={{
                padding: "12px 16px",
                borderBottom: `1px solid ${pillar.color}18`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontSize: "16px" }}>{pillar.icon}</span>
                  <span style={{ fontSize: "13px", fontWeight: "700", color: pillar.color, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                    {pillar.label}
                  </span>
                </div>
                <span style={{ fontSize: "12px", color: doneCount === habits.length ? "#5ae05a" : "#444" }}>
                  {doneCount}/{habits.length}
                </span>
              </div>
              <div style={{ padding: "10px 12px", display: "flex", flexDirection: "column", gap: "8px" }}>
                {habits.map((habit, i) => {
                  const isChecked = checked[`${dayName}-${key}-${i}`];
                  return (
                    <button key={i} onClick={() => toggleHabit(dayName, key, i)} style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      padding: "4px 4px",
                      textAlign: "left",
                      width: "100%",
                    }}>
                      <div style={{
                        width: "22px",
                        height: "22px",
                        borderRadius: "6px",
                        border: isChecked ? "none" : `2px solid ${pillar.color}55`,
                        background: isChecked ? pillar.color : "transparent",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        transition: "all 0.15s",
                      }}>
                        {isChecked && <span style={{ color: "#0a0a0f", fontSize: "13px", fontWeight: "700" }}>✓</span>}
                      </div>
                      <span style={{
                        fontSize: "14px",
                        color: isChecked ? "#444" : "#c8c4ba",
                        textDecoration: isChecked ? "line-through" : "none",
                        lineHeight: "1.4",
                        transition: "all 0.15s",
                      }}>
                        {habit}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Daily Schedule */}
      <div style={{ margin: "0 20px 16px", background: "#0f0f1a", border: "1px solid #1e1e2e", borderRadius: "14px", padding: "16px" }}>
        <div style={{ fontSize: "11px", color: "#555", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
          ⏰ Daily Schedule
        </div>
        {[
          { time: "6:00 AM", task: "Wake up" },
          { time: "6:05 AM", task: "Cold water + properly wake up" },
          { time: "6:10 AM", task: "Bible + Prayer (20 min)" },
          { time: "6:30 AM", task: "Light movement / stretching" },
          { time: "7:00 AM", task: "Get ready for work" },
          { time: "8:00 AM", task: "Work — deep focus first 90 min" },
          { time: "5:00 PM", task: "Finish work" },
          { time: "7:00 PM", task: dayName === "Tuesday" || dayName === "Wednesday" || dayName === "Friday" ? "Study block (certificate)" : dayName === "Monday" || dayName === "Thursday" ? "Dinner + prep for soccer" : "Personal time / planning" },
          { time: "8:00 PM", task: dayName === "Monday" || dayName === "Thursday" ? "Soccer ⚽" : "Workout / GF time / relax" },
          { time: "10:30 PM", task: "Sleep 🛌" },
        ].map((item, i) => (
          <div key={i} style={{
            display: "flex",
            gap: "12px",
            padding: "5px 0",
            borderBottom: i < 9 ? "1px solid #111" : "none",
          }}>
            <span style={{ fontSize: "12px", color: "#c9a84c", minWidth: "60px" }}>{item.time}</span>
            <span style={{ fontSize: "13px", color: "#888" }}>{item.task}</span>
          </div>
        ))}
      </div>

      {/* Discipline Rules */}
      <div style={{ margin: "0 20px 16px" }}>
        <button onClick={() => setShowRules(r => !r)} style={{
          width: "100%",
          background: "rgba(201,168,76,0.06)",
          border: "1px solid #c9a84c33",
          borderRadius: "12px",
          padding: "14px 16px",
          cursor: "pointer",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
          <span style={{ fontSize: "13px", color: "#c9a84c", fontWeight: "700", letterSpacing: "0.06em", textTransform: "uppercase" }}>
            🧱 Discipline Rules
          </span>
          <span style={{ color: "#c9a84c", fontSize: "14px" }}>{showRules ? "▲" : "▼"}</span>
        </button>
        {showRules && (
          <div style={{
            background: "rgba(201,168,76,0.04)",
            border: "1px solid #c9a84c22",
            borderTop: "none",
            borderRadius: "0 0 12px 12px",
            padding: "12px 16px",
          }}>
            {DISCIPLINE_RULES.map((rule, i) => (
              <div key={i} style={{
                display: "flex",
                gap: "10px",
                padding: "6px 0",
                fontSize: "13px",
                color: "#999",
                borderBottom: i < DISCIPLINE_RULES.length - 1 ? "1px solid #111" : "none",
              }}>
                <span style={{ color: "#c9a84c" }}>→</span>
                {rule}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bible Plan */}
      <div style={{
        margin: "0 20px 32px",
        background: "rgba(201,168,76,0.05)",
        border: "1px solid #c9a84c22",
        borderRadius: "12px",
        padding: "14px 16px",
      }}>
        <div style={{ fontSize: "11px", color: "#555", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "10px" }}>
          📖 Bible Reading Plan
        </div>
        {[
          { phase: "Month 1", text: "Proverbs — 1 chapter daily (31 days)" },
          { phase: "Month 2", text: "Gospel of Matthew — practical faith" },
          { phase: "Month 3", text: "Psalms — prayer & connection with God" },
        ].map((p, i) => (
          <div key={i} style={{ display: "flex", gap: "10px", marginBottom: i < 2 ? "8px" : 0 }}>
            <span style={{ fontSize: "12px", color: "#c9a84c", minWidth: "65px" }}>{p.phase}</span>
            <span style={{ fontSize: "13px", color: "#777" }}>{p.text}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{ textAlign: "center", padding: "20px 20px 40px", borderTop: "1px solid #0f0f1a" }}>
        <p style={{ margin: 0, fontSize: "13px", color: "#333", letterSpacing: "0.05em", fontStyle: "italic" }}>
          "You don't quit the system."
        </p>
        <p style={{ margin: "4px 0 0", fontSize: "11px", color: "#222", letterSpacing: "0.08em" }}>
          90 DAYS. STAY THE COURSE.
        </p>
      </div>
    </div>
  );
}
