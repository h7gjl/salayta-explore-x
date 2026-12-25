"use client";

import { useMemo, useState } from "react";
import { Activity, BarChart3, Bot, CircleHelp, Gauge, Instagram, LayoutDashboard, Search, ShieldCheck, Sparkles, TrendingUp, Video } from "lucide-react";

type ReelStats = {
  views: string;
  likes: string;
  comments: string;
  shares: string;
  saves: string;
  reach: string;
  followers: string;
};

const initialStats: ReelStats = {
  views: "12000",
  likes: "950",
  comments: "74",
  shares: "110",
  saves: "180",
  reach: "9800",
  followers: "5000"
};

function numberValue(value: string) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

export default function Home() {
  const [stats, setStats] = useState<ReelStats>(initialStats);
  const [analyzed, setAnalyzed] = useState(false);
  const [accountName, setAccountName] = useState("");
  const [contentType, setContentType] = useState("ترفيهي");
  const values = useMemo(() => ({
    views: numberValue(stats.views),
    likes: numberValue(stats.likes),
    comments: numberValue(stats.comments),
    shares: numberValue(stats.shares),
    saves: numberValue(stats.saves),
    reach: numberValue(stats.reach),
    followers: numberValue(stats.followers)
  }), [stats]);

  const engagement = values.reach > 0
    ? ((values.likes + values.comments + values.shares + values.saves) / values.reach) * 100
    : 0;
  const shareRate = values.views > 0 ? (values.shares / values.views) * 100 : 0;
  const saveRate = values.views > 0 ? (values.saves / values.views) * 100 : 0;
  const viewToFollower = values.followers > 0 ? values.views / values.followers : 0;
  const score = Math.min(100, Math.round(engagement * 5 + shareRate * 180 + saveRate * 100 + Math.min(viewToFollower, 5) * 3));
  const rating = score >= 75 ? "مؤشرات قوية" : score >= 45 ? "مؤشرات متوسطة" : "يحتاج تحسين";

  const update = (key: keyof ReelStats, value: string) => {
    setStats(current => ({ ...current, [key]: value }));
    setAnalyzed(false);
  };

  return (
    <main className="shell">
      <div className="mx-auto flex min-h-screen max-w-[1500px]">
        <aside className="sidebar hidden w-64 shrink-0 flex-col p-5 lg:flex">
          <div className="mb-10 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#7ce7c4] text-xl font-black text-[#10131b]">S</div>
            <div><div className="font-black tracking-wide">SALAYTA</div><div className="text-xs muted">EXPLORE X</div></div>
          </div>
          <div className="mb-3 px-3 text-xs font-bold muted">القائمة الرئيسية</div>
          <nav className="space-y-2 text-sm">
            <div className="flex items-center gap-3 rounded-xl bg-[#263b3a] px-3 py-3 text-[#7ce7c4]"><LayoutDashboard size={18}/> لوحة التحكم</div>
            <div className="flex items-center gap-3 rounded-xl px-3 py-3 muted"><Instagram size={18}/> تحليل الحساب</div>
            <div className="flex items-center gap-3 rounded-xl px-3 py-3 muted"><Video size={18}/> تحليل المقاطع</div>
            <div className="flex items-center gap-3 rounded-xl px-3 py-3 muted"><ShieldCheck size={18}/> أهلية التوصية</div>
            <div className="flex items-center gap-3 rounded-xl px-3 py-3 muted"><Bot size={18}/> مساعد النمو</div>
            <div className="flex items-center gap-3 rounded-xl px-3 py-3 muted"><BarChart3 size={18}/> التقارير</div>
          </nav>
          <div className="mt-auto rounded-xl border border-[#293142] p-4">
            <div className="mb-2 flex items-center gap-2 text-sm font-bold"><CircleHelp size={16}/> تنبيه مهم</div>
            <p className="text-xs leading-6 muted">الأداة تحلل البيانات المتاحة ولا تستطيع كشف خوارزمية إنستغرام الداخلية أو ضمان الظهور في الاستكشاف.</p>
          </div>
        </aside>

        <section className="min-w-0 flex-1 p-4 sm:p-7 lg:p-9">
          <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div><p className="mb-2 text-sm muted">منصة تحليل ونمو المحتوى</p><h1 className="text-2xl font-black sm:text-3xl">لوحة التحكم</h1><p className="mt-2 text-sm muted">افهم أداء محتواك وخذ قرارات مبنية على الأرقام</p></div>
            <div className="flex items-center gap-2 rounded-full border border-[#293142] bg-[#171c27] px-4 py-2 text-xs"><span className="h-2 w-2 rounded-full bg-[#7ce7c4]"/> النسخة التجريبية 0.1</div>
          </header>

          <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { label: "المشاهدات", value: values.views.toLocaleString("en-US"), icon: Video, hint: "للمقطع المدخل" },
              { label: "معدل التفاعل", value: engagement.toFixed(2) + "%", icon: Activity, hint: "من الوصول" },
              { label: "معدل المشاركة", value: shareRate.toFixed(2) + "%", icon: TrendingUp, hint: "من المشاهدات" },
              { label: "معدل الحفظ", value: saveRate.toFixed(2) + "%", icon: Gauge, hint: "من المشاهدات" }
            ].map((item) => {
              const Icon = item.icon;
              return <div className="panel p-5" key={item.label}><div className="mb-4 flex items-center justify-between"><span className="text-sm muted">{item.label}</span><Icon size={19} className="text-[#7ce7c4]"/></div><div className="text-2xl font-black" dir="ltr">{item.value}</div><div className="mt-2 text-xs muted">{item.hint}</div></div>;
            })}
          </div>

          <div className="grid items-start gap-5 xl:grid-cols-[1.25fr_.75fr]">
            <div className="panel p-5 sm:p-6">
              <div className="mb-5 flex items-center justify-between gap-3"><div><h2 className="text-lg font-extrabold">تحليل مقطع إنستغرام</h2><p className="mt-1 text-xs muted">أدخل الأرقام من إحصاءات المقطع داخل إنستغرام</p></div><div className="rounded-xl bg-[#263b3a] p-3 text-[#7ce7c4]"><Instagram size={22}/></div></div>
              <div className="mb-4 grid gap-4 sm:grid-cols-2">
                <label className="text-sm">اسم الحساب (اختياري)<input className="field mt-2" placeholder="@username" value={accountName} onChange={e => setAccountName(e.target.value)} dir="ltr"/></label>
                <label className="text-sm">نوع المحتوى<select className="field mt-2" value={contentType} onChange={e => setContentType(e.target.value)}><option>ترفيهي</option><option>تعليمي</option><option>قصص واقعية</option><option>أخبار</option><option>تسويقي</option><option>شخصي</option></select></label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {([
                  ["views", "المشاهدات"],
                  ["reach", "الحسابات التي تم الوصول إليها"],
                  ["likes", "الإعجابات"],
                  ["comments", "التعليقات"],
                  ["shares", "المشاركات"],
                  ["saves", "عمليات الحفظ"],
                  ["followers", "عدد متابعي الحساب"]
                ] as [keyof ReelStats, string][]).map(([key, label]) => <label className="text-sm" key={key}>{label}<input className="field mt-2" type="number" min="0" inputMode="numeric" value={stats[key]} onChange={e => update(key, e.target.value)}/></label>)}
              </div>
              <button className="btn mt-6 flex w-full items-center justify-center gap-2" onClick={() => setAnalyzed(true)}><Search size={18}/> حلل أداء المقطع</button>
              {analyzed && <div className="mt-5 rounded-xl border border-[#35594f] bg-[#172c29] p-4"><div className="mb-2 flex items-center gap-2 font-bold text-[#7ce7c4]"><Sparkles size={18}/> اكتمل التحليل الأولي</div><p className="text-sm leading-7">تم حساب المؤشرات من البيانات المدخلة{accountName ? " للحساب " + accountName : ""}، وتصنيف المحتوى: {contentType}. انتقل إلى بطاقة التقييم لقراءة النتيجة.</p></div>}
            </div>

            <div className="space-y-5">
              <div className="panel p-5">
                <div className="mb-4 flex items-center justify-between"><h2 className="font-extrabold">مؤشر أداء المقطع</h2><Gauge className="text-[#7ce7c4]" size={20}/></div>
                <div className="mx-auto my-5 grid h-40 w-40 place-items-center rounded-full" style={{ background: `conic-gradient(#7ce7c4 ${score * 3.6}deg, #30394b 0deg)` }}><div className="grid h-32 w-32 place-items-center rounded-full bg-[#171c27]"><div className="text-center"><div className="text-4xl font-black" dir="ltr">{score}</div><div className="text-xs muted">من 100</div></div></div></div>
                <div className="text-center"><div className="font-bold">{rating}</div><p className="mt-2 text-xs leading-6 muted">مؤشر تجريبي مبني على الأرقام المدخلة، وليس تقييماً رسمياً من إنستغرام.</p></div>
              </div>
              <div className="panel p-5">
                <div className="mb-4 flex items-center gap-2 font-extrabold"><Bot size={19} className="text-[#7ce7c4]"/> قراءة المؤشرات</div>
                <ul className="space-y-3 text-sm leading-6">
                  <li className="flex justify-between gap-3"><span className="muted">نسبة المشاهدات للمتابعين</span><b dir="ltr">{viewToFollower.toFixed(2)}x</b></li>
                  <li className="flex justify-between gap-3"><span className="muted">نسبة الحفظ</span><b dir="ltr">{saveRate.toFixed(2)}%</b></li>
                  <li className="flex justify-between gap-3"><span className="muted">نسبة المشاركة</span><b dir="ltr">{shareRate.toFixed(2)}%</b></li>
                </ul>
                <div className="mt-4 border-t border-[#293142] pt-4 text-xs leading-6 muted">مبدئياً: راقب المشاركات والحفظ ومدة المشاهدة والاحتفاظ بالجمهور. هذه البيانات أهم من الاعتماد على عدد الإعجابات وحده.</div>
              </div>
            </div>
          </div>

          <div className="panel mt-5 flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div><div className="font-bold">المرحلة التالية: فحص أهلية التوصية والربط الرسمي</div><p className="mt-1 text-xs leading-6 muted">سنضيف فحص حالة الحساب من الميزات المتاحة رسمياً، ثم ربط إنستغرام بموافقة صاحب الحساب وصلاحيات Meta.</p></div>
            <div className="shrink-0 rounded-lg border border-[#394456] px-3 py-2 text-xs muted">قيد التطوير</div>
          </div>
          <footer className="mt-8 text-center text-xs muted">SALAYTA EXPLORE X · لا توجد ضمانات للوصول إلى صفحة الاستكشاف</footer>
        </section>
      </div>
    </main>
  );
}
