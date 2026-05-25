import { useState } from "react";

// ── Default quest data ──────────────────────────────────────────────
const DEFAULT_QUESTS = [
  { id: 1,  name: "關卡一",  icon: "⚔️", rule: "請由關主填寫本關規則。", code: "CODE01" },
  { id: 2,  name: "關卡二",  icon: "🧠", rule: "請由關主填寫本關規則。", code: "CODE02" },
  { id: 3,  name: "關卡三",  icon: "⚡", rule: "請由關主填寫本關規則。", code: "CODE03" },
  { id: 4,  name: "關卡四",  icon: "🎨", rule: "請由關主填寫本關規則。", code: "CODE04" },
  { id: 5,  name: "關卡五",  icon: "🤝", rule: "請由關主填寫本關規則。", code: "CODE05" },
  { id: 6,  name: "關卡六",  icon: "🔮", rule: "請由關主填寫本關規則。", code: "CODE06" },
  { id: 7,  name: "關卡七",  icon: "🦁", rule: "請由關主填寫本關規則。", code: "CODE07" },
  { id: 8,  name: "關卡八",  icon: "🌟", rule: "請由關主填寫本關規則。", code: "CODE08" },
  { id: 9,  name: "關卡九",  icon: "🔥", rule: "請由關主填寫本關規則。", code: "CODE09" },
  { id: 10, name: "關卡十",  icon: "👑", rule: "請由關主填寫本關規則。", code: "CODE10" },
];

const STORAGE_KEY_PROGRESS = "stampcard_progress_v1";
const STORAGE_KEY_QUESTS   = "stampcard_quests_v1";
const STORAGE_KEY_REDEEMED = "stampcard_redeemed_v1";
const ADMIN_PASSWORD       = "MASTER2025";
const REDEEM_CODE          = "3560"; // 關主核銷碼，可在此修改

// ── Helpers ─────────────────────────────────────────────────────────
function loadProgress() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY_PROGRESS)) || {}; }
  catch { return {}; }
}
function saveProgress(p) { localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(p)); }

function loadQuests() {
  try {
    const q = JSON.parse(localStorage.getItem(STORAGE_KEY_QUESTS));
    return q && q.length === 10 ? q : DEFAULT_QUESTS;
  } catch { return DEFAULT_QUESTS; }
}
function saveQuests(q) { localStorage.setItem(STORAGE_KEY_QUESTS, JSON.stringify(q)); }

function loadRedeemed() {
  try { return localStorage.getItem(STORAGE_KEY_REDEEMED) === "true"; }
  catch { return false; }
}
function saveRedeemed() { localStorage.setItem(STORAGE_KEY_REDEEMED, "true"); }

// ── Quest Card ───────────────────────────────────────────────────────
function QuestCard({ quest, done, index, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{ animationDelay: `${index * 60}ms` }}
      className={`
        relative flex flex-col items-center justify-center gap-1 p-3 rounded-2xl
        border-2 transition-all duration-300 active:scale-95
        ${done
          ? "border-amber-400 bg-gradient-to-br from-amber-400/20 to-orange-400/20 shadow-lg shadow-amber-500/20"
          : "border-slate-700/60 bg-slate-800/60 hover:border-slate-600"}
        animate-fadeIn
      `}
    >
      {done && <div className="absolute inset-0 rounded-2xl bg-amber-400/5 pointer-events-none" />}
      <span className="text-2xl leading-none">{quest.icon}</span>
      <span className={`text-xs font-bold tracking-wide text-center leading-tight
        ${done ? "text-amber-300" : "text-slate-400"}`}>
        {quest.name}
      </span>
      {done ? (
        <span className="text-[10px] font-black tracking-widest text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/30">
          ✓ 完成
        </span>
      ) : (
        <span className="text-[10px] text-slate-600 tracking-widest">#{quest.id}</span>
      )}
      {done && (
        <div className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-amber-400 flex items-center justify-center shadow-sm">
          <span className="text-[8px] font-black text-slate-900">✓</span>
        </div>
      )}
    </button>
  );
}

// ── Quest Modal ──────────────────────────────────────────────────────
function Modal({ quest, done, onClose, onSubmit }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [shaking, setShaking] = useState(false);

  function handleSubmit() {
    if (code.trim().toUpperCase() === quest.code.toUpperCase()) {
      onSubmit(quest.id);
      onClose();
    } else {
      setError("暗號錯誤！請再試一次 🔐");
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      setCode("");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative w-full max-w-sm bg-slate-900 border border-slate-700 rounded-3xl p-6 shadow-2xl
        animate-slideUp ${shaking ? "animate-shake" : ""}`}>
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="text-3xl mb-1">{quest.icon}</div>
            <h2 className="text-lg font-black text-white tracking-wide">{quest.name}</h2>
            <span className="text-xs text-slate-500">關卡 #{quest.id}</span>
          </div>
          <button onClick={onClose}
            className="text-slate-500 hover:text-white w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-800 transition-colors">
            ✕
          </button>
        </div>
        <div className="bg-slate-800/80 rounded-2xl p-4 mb-5 border border-slate-700/50">
          <p className="text-xs text-amber-400 font-bold mb-1 tracking-widest uppercase">闖關規則</p>
          <p className="text-sm text-slate-300 leading-relaxed">{quest.rule}</p>
        </div>
        {done ? (
          <div className="text-center py-3">
            <div className="text-4xl mb-2">🏆</div>
            <p className="text-amber-400 font-black tracking-widest">已完成此關卡！</p>
          </div>
        ) : (
          <>
            <div className="mb-4">
              <label className="block text-xs text-slate-500 font-bold tracking-widest uppercase mb-2">輸入暗號</label>
              <input
                type="text"
                value={code}
                onChange={e => { setCode(e.target.value); setError(""); }}
                onKeyDown={e => e.key === "Enter" && handleSubmit()}
                placeholder="向關主詢問本關暗號…"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm
                  placeholder-slate-600 focus:outline-none focus:border-amber-400 transition-colors
                  tracking-widest font-mono uppercase"
                autoComplete="off"
                autoCapitalize="characters"
              />
              {error && <p className="text-rose-400 text-xs mt-2 font-medium">{error}</p>}
            </div>
            <button
              onClick={handleSubmit}
              disabled={!code.trim()}
              className="w-full py-3.5 rounded-xl font-black tracking-widest text-sm
                bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900
                disabled:opacity-30 disabled:cursor-not-allowed
                active:scale-95 transition-all duration-150 shadow-lg shadow-amber-500/25">
              驗證暗號 🔓
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ── Redeem Modal ─────────────────────────────────────────────────────
function RedeemModal({ onClose, onSuccess }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [shaking, setShaking] = useState(false);

  function handleRedeem() {
    if (code.trim().toUpperCase() === REDEEM_CODE.toUpperCase()) {
      saveRedeemed();
      onSuccess();
    } else {
      setError("核銷碼錯誤，請向關主確認 🔐");
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      setCode("");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative w-full max-w-sm bg-slate-900 border border-green-700/50 rounded-3xl p-6 shadow-2xl animate-slideUp ${shaking ? "animate-shake" : ""}`}>
        <div className="text-center mb-5">
          <div className="text-4xl mb-2">🎁</div>
          <h2 className="text-lg font-black text-white tracking-wide">兌換獎品</h2>
          <p className="text-xs text-slate-400 mt-1">請向關主索取核銷碼，完成兌換後將無法再次使用</p>
        </div>
        <div className="bg-amber-400/10 border border-amber-400/20 rounded-2xl p-3 mb-5 text-center">
          <p className="text-xs text-amber-400 font-bold">⚠️ 注意：兌換後此卡將永久鎖定</p>
        </div>
        <label className="block text-xs text-slate-500 font-bold tracking-widest uppercase mb-2">輸入核銷碼</label>
        <input
          type="text"
          value={code}
          onChange={e => { setCode(e.target.value); setError(""); }}
          onKeyDown={e => e.key === "Enter" && handleRedeem()}
          placeholder="請向關主索取核銷碼…"
          className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm
            placeholder-slate-600 focus:outline-none focus:border-green-400 transition-colors
            tracking-widest font-mono uppercase mb-3"
          autoComplete="off"
          autoCapitalize="characters"
        />
        {error && <p className="text-rose-400 text-xs mb-3 font-medium">{error}</p>}
        <button
          onClick={handleRedeem}
          disabled={!code.trim()}
          className="w-full py-3.5 rounded-xl font-black tracking-widest text-sm
            bg-gradient-to-r from-green-400 to-emerald-500 text-slate-900
            disabled:opacity-30 disabled:cursor-not-allowed
            active:scale-95 transition-all duration-150 shadow-lg shadow-green-500/25 mb-2">
          確認兌換 🎉
        </button>
        <button onClick={onClose}
          className="w-full py-2.5 rounded-xl font-bold text-xs text-slate-500 hover:text-slate-300 transition-colors">
          取消
        </button>
      </div>
    </div>
  );
}

// ── Progress Bar ─────────────────────────────────────────────────────
function ProgressBar({ count, redeemed, onRedeemClick }) {
  const pct = (count / 10) * 100;
  const rewardUnlocked = count >= 8;
  const allDone = count === 10;

  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs text-slate-500 font-bold tracking-widest uppercase">闖關進度</span>
        <span className="text-xs font-black text-amber-400">{count} / 10</span>
      </div>
      <div className="relative h-2 bg-slate-800 rounded-full overflow-visible border border-slate-700 mb-1">
        <div
          className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all duration-700 ease-out"
          style={{ width: `${pct}%` }}
        />
        <div className="absolute top-1/2 -translate-y-1/2" style={{ left: "80%" }}>
          <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center -translate-x-1/2
            transition-all duration-500 shadow-lg
            ${rewardUnlocked ? "bg-green-400 border-green-300 shadow-green-500/40" : "bg-slate-700 border-slate-600"}`}>
            <span className="text-[8px]">{rewardUnlocked ? "✓" : "🎁"}</span>
          </div>
        </div>
      </div>
      <div className="flex justify-end mb-3">
        <span className={`text-[10px] tracking-widest font-bold transition-colors
          ${rewardUnlocked ? "text-green-400" : "text-slate-600"}`}>
          🎁 8關可換獎品
        </span>
      </div>

      {/* Already redeemed */}
      {redeemed && (
        <div className="rounded-2xl p-4 border border-slate-700 bg-slate-800/60 text-center">
          <div className="text-2xl mb-1">✅</div>
          <p className="font-black text-sm text-slate-400 tracking-wide">獎品已兌換完畢</p>
          <p className="text-xs text-slate-600 mt-1">此集點卡已完成核銷，感謝參與！</p>
        </div>
      )}

      {/* Reward unlocked, not yet redeemed */}
      {rewardUnlocked && !redeemed && (
        <div className={`rounded-2xl p-4 border text-center
          ${allDone
            ? "bg-gradient-to-r from-amber-400/20 to-orange-400/20 border-amber-400/40"
            : "bg-gradient-to-r from-green-500/15 to-emerald-500/15 border-green-500/30"}`}>
          <div className="text-2xl mb-1">{allDone ? "🏆" : "🎁"}</div>
          <p className={`font-black text-sm tracking-wide mb-1 ${allDone ? "text-amber-400" : "text-green-400"}`}>
            {allDone ? "全部完成！傳奇闖關者！" : "恭喜！你已解鎖獎品兌換資格！"}
          </p>
          <button
            onClick={onRedeemClick}
            className="mt-2 px-5 py-2 bg-green-400 text-slate-900 rounded-xl font-black text-xs tracking-widest
              active:scale-95 transition-transform shadow-lg shadow-green-500/30">
            立即兌換獎品 →
          </button>
        </div>
      )}

      {/* Not yet unlocked */}
      {!rewardUnlocked && !redeemed && (
        <p className="text-center text-slate-700 text-[10px] tracking-widest">
          還差 {8 - count} 關即可兌換獎品
        </p>
      )}
    </div>
  );
}

// ── Admin Panel ──────────────────────────────────────────────────────
function AdminPanel({ quests, onSave, onClose, onReset }) {
  const [draft, setDraft] = useState(quests.map(q => ({ ...q })));
  const [confirmReset, setConfirmReset] = useState(false);

  function update(i, field, val) {
    setDraft(d => d.map((q, idx) => idx === i ? { ...q, [field]: val } : q));
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-950" style={{ overflowY: "scroll", WebkitOverflowScrolling: "touch" }}>
      <div className="sticky top-0 z-10 bg-slate-950/95 backdrop-blur border-b border-slate-800 px-4 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-base font-black text-white tracking-wider">🔑 關主控制台</h1>
          <p className="text-xs text-slate-500">設定各關卡規則與暗號</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => { onSave(draft); onClose(); }}
            className="px-4 py-2 bg-amber-400 text-slate-900 rounded-xl font-black text-xs tracking-wider active:scale-95 transition-transform">
            儲存
          </button>
          <button onClick={onClose}
            className="px-3 py-2 bg-slate-800 text-slate-400 rounded-xl font-bold text-xs active:scale-95 transition-transform">
            ✕
          </button>
        </div>
      </div>

      <div className="p-4 space-y-4 pb-8">
        {/* Redeem code info */}
        <div className="bg-green-950/30 border border-green-900/50 rounded-2xl p-4">
          <p className="text-xs text-green-400 font-bold mb-1 tracking-wide">🎁 目前核銷碼</p>
          <p className="font-mono text-green-300 font-black tracking-widest text-sm">{REDEEM_CODE}</p>
          <p className="text-[10px] text-slate-500 mt-1">兌換獎品時，告知闖關者此碼即可核銷。如需修改請更改程式碼中的 REDEEM_CODE 常數。</p>
        </div>

        {draft.map((q, i) => (
          <div key={q.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">{q.icon}</span>
              <span className="font-black text-white text-sm">{q.name}</span>
              <span className="ml-auto text-xs text-slate-600">#{q.id}</span>
            </div>

            <div className="flex gap-2 mb-3">
              <div className="w-16">
                <label className="block text-[10px] text-slate-500 font-bold tracking-widest uppercase mb-1">圖示</label>
                <input
                  type="text"
                  value={q.icon}
                  onChange={e => update(i, "icon", e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-2 py-2 text-white text-sm
                    focus:outline-none focus:border-amber-400 transition-colors text-center"
                />
              </div>
              <div className="flex-1">
                <label className="block text-[10px] text-slate-500 font-bold tracking-widest uppercase mb-1">關卡名稱</label>
                <input
                  type="text"
                  value={q.name}
                  onChange={e => update(i, "name", e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs
                    focus:outline-none focus:border-amber-400 transition-colors"
                />
              </div>
            </div>

            <label className="block text-[10px] text-slate-500 font-bold tracking-widest uppercase mb-1">闖關規則</label>
            <textarea
              value={q.rule}
              onChange={e => update(i, "rule", e.target.value)}
              rows={2}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs
                focus:outline-none focus:border-amber-400 transition-colors resize-none mb-3 leading-relaxed"
            />

            <label className="block text-[10px] text-slate-500 font-bold tracking-widest uppercase mb-1">驗證暗號</label>
            <input
              type="text"
              value={q.code}
              onChange={e => update(i, "code", e.target.value.toUpperCase())}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-amber-400 text-xs
                focus:outline-none focus:border-amber-400 transition-colors font-mono tracking-widest uppercase"
            />
          </div>
        ))}

        <div className="bg-rose-950/30 border border-rose-900/50 rounded-2xl p-4">
          <p className="text-xs text-rose-400 font-bold mb-3 tracking-wide">⚠️ 危險區域</p>
          {!confirmReset ? (
            <button
              onClick={() => setConfirmReset(true)}
              className="w-full py-2.5 bg-rose-900/50 border border-rose-800 text-rose-400 rounded-xl text-xs font-bold tracking-wider active:scale-95 transition-transform">
              清除所有闖關進度與兌換紀錄
            </button>
          ) : (
            <div className="space-y-2">
              <p className="text-xs text-rose-300 text-center font-bold">確定要清除嗎？此操作無法復原！</p>
              <button
                onClick={() => {
                  localStorage.removeItem(STORAGE_KEY_PROGRESS);
                  localStorage.removeItem(STORAGE_KEY_REDEEMED);
                  window.location.reload();
                }}
                className="w-full py-2.5 bg-rose-600 border border-rose-500 text-white rounded-xl text-xs font-black tracking-wider active:scale-95 transition-transform">
                ✓ 確認清除
              </button>
              <button
                onClick={() => setConfirmReset(false)}
                className="w-full py-2.5 bg-slate-800 border border-slate-700 text-slate-400 rounded-xl text-xs font-bold tracking-wider active:scale-95 transition-transform">
                取消
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Admin Login ──────────────────────────────────────────────────────
function AdminLogin({ onSuccess, onCancel }) {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  function check() {
    if (pw === ADMIN_PASSWORD) { onSuccess(); }
    else { setErr("密碼錯誤！"); setPw(""); }
  }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/70 backdrop-blur-sm"
      onClick={e => e.target === e.currentTarget && onCancel()}>
      <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6 w-full max-w-xs shadow-2xl animate-slideUp">
        <div className="text-center mb-5">
          <div className="text-3xl mb-2">🔑</div>
          <h2 className="text-white font-black tracking-wider">關主驗證</h2>
          <p className="text-slate-500 text-xs mt-1">輸入關主密碼以進入管理介面</p>
        </div>
        <input
          type="password"
          value={pw}
          onChange={e => { setPw(e.target.value); setErr(""); }}
          onKeyDown={e => e.key === "Enter" && check()}
          placeholder="關主密碼"
          className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm
            placeholder-slate-600 focus:outline-none focus:border-amber-400 transition-colors mb-3"
        />
        {err && <p className="text-rose-400 text-xs mb-3 font-medium">{err}</p>}
        <button onClick={check}
          className="w-full py-3 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 rounded-xl font-black text-sm tracking-wider active:scale-95 transition-transform">
          進入
        </button>
      </div>
    </div>
  );
}

// ── Main App ─────────────────────────────────────────────────────────
export default function App() {
  const [quests, setQuests]           = useState(loadQuests);
  const [progress, setProgress]       = useState(loadProgress);
  const [redeemed, setRedeemed]       = useState(loadRedeemed);
  const [active, setActive]           = useState(null);
  const [showRedeem, setShowRedeem]   = useState(false);
  const [showAdmin, setShowAdmin]     = useState(false);
  const [showLogin, setShowLogin]     = useState(false);
  const [adminAuthed, setAdminAuthed] = useState(false);

  const doneCount = Object.values(progress).filter(Boolean).length;

  function stamp(id) {
    const next = { ...progress, [id]: true };
    setProgress(next);
    saveProgress(next);
  }

  function handleSaveQuests(updated) {
    setQuests(updated);
    saveQuests(updated);
  }

  function openAdmin() {
    if (adminAuthed) { setShowAdmin(true); }
    else { setShowLogin(true); }
  }

  function handleRedeemSuccess() {
    setRedeemed(true);
    setShowRedeem(false);
  }

  function handleReset() {
    setProgress({});
    setRedeemed(false);
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;700;900&family=Space+Grotesk:wght@400;700&display=swap');
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        body { background: #0b0f1a; font-family: 'Noto Sans TC', sans-serif; margin: 0; overflow-x: hidden; }
        @keyframes fadeIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
        @keyframes slideUp { from { opacity:0; transform:translateY(40px); } to { opacity:1; transform:translateY(0); } }
        @keyframes shake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-8px)} 40%{transform:translateX(8px)} 60%{transform:translateX(-5px)} 80%{transform:translateX(5px)} }
        .animate-fadeIn { animation: fadeIn 0.4s ease-out both; }
        .animate-slideUp { animation: slideUp 0.35s cubic-bezier(.22,1,.36,1) both; }
        .animate-shake { animation: shake 0.5s ease-in-out; }
        ::-webkit-scrollbar { display: none; }
      `}</style>

      <div className="min-h-screen bg-slate-950 text-white flex flex-col" style={{ maxWidth: 430, margin: "0 auto" }}>

        {/* Header */}
        <div className="px-5 pt-8 pb-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[10px] text-amber-400 font-black tracking-[0.25em] uppercase mb-1">Digital Quest Card</p>
              <h1 className="text-2xl font-black tracking-tight text-white leading-none">
                數位闖關<br /><span className="text-amber-400">集點卡</span>
              </h1>
            </div>
            <button onClick={openAdmin}
              className="w-10 h-10 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center
                text-slate-500 hover:text-amber-400 hover:border-amber-400/50 transition-all active:scale-90 text-lg">
              🔑
            </button>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <div className="flex -space-x-1">
              {Array.from({ length: 10 }, (_, i) => (
                <div key={i} className={`w-3.5 h-3.5 rounded-full border-2 border-slate-950 transition-all duration-500
                  ${i < doneCount ? "bg-amber-400" : "bg-slate-700"}`} />
              ))}
            </div>
            <span className="text-sm text-slate-400">
              <span className="text-amber-400 font-black">{doneCount}</span>
              <span className="text-slate-600"> / 10 關完成</span>
            </span>
          </div>
        </div>

        {/* Card container */}
        <div className="flex-1 px-4 pb-8">
          <ProgressBar
            count={doneCount}
            redeemed={redeemed}
            onRedeemClick={() => setShowRedeem(true)}
          />
          <div className="grid grid-cols-2 gap-3">
            {quests.map((q, i) => (
              <QuestCard
                key={q.id}
                quest={q}
                done={!!progress[q.id]}
                index={i}
                onClick={() => setActive(q)}
              />
            ))}
          </div>
          <p className="text-center text-slate-700 text-[10px] tracking-widest mt-6 font-medium">
            點擊關卡 → 查看規則 → 輸入暗號
          </p>
        </div>
      </div>

      {active && (
        <Modal
          quest={active}
          done={!!progress[active.id]}
          onClose={() => setActive(null)}
          onSubmit={stamp}
        />
      )}

      {showRedeem && (
        <RedeemModal
          onClose={() => setShowRedeem(false)}
          onSuccess={handleRedeemSuccess}
        />
      )}

      {showLogin && (
        <AdminLogin
          onSuccess={() => { setAdminAuthed(true); setShowLogin(false); setShowAdmin(true); }}
          onCancel={() => setShowLogin(false)}
        />
      )}

      {showAdmin && (
        <AdminPanel
          quests={quests}
          onSave={handleSaveQuests}
          onClose={() => setShowAdmin(false)}
          onReset={handleReset}
        />
      )}
    </>
  );
}
