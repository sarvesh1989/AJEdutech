// Stylised mini-UI mockups for each project type.
const Frame = ({ children, dark = true }) => (
  <div className={`relative h-full w-full overflow-hidden ${dark ? 'bg-navy' : 'bg-mist'}`}>
    <div className="grid-lines absolute inset-0 opacity-60" />
    <div className="relative flex h-full items-center justify-center p-5">{children}</div>
  </div>
)

const Window = ({ children, title }) => (
  <div className="w-full max-w-[300px] overflow-hidden rounded-xl border border-white/10 bg-[#0B2452] shadow-2xl">
    <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
      <span className="h-2 w-2 rounded-full bg-red-400" /><span className="h-2 w-2 rounded-full bg-gold" /><span className="h-2 w-2 rounded-full bg-emerald-400" />
      {title && <span className="ml-2 text-[10px] text-white/50">{title}</span>}
    </div>
    <div className="p-3">{children}</div>
  </div>
)

const bar = (w, c = 'bg-white/15') => <div className={`h-2 rounded ${c}`} style={{ width: w }} />

export default function ProjectVisual({ type }) {
  switch (type) {
    case 'chat':
      return (
        <Frame>
          <Window title="ai-assistant">
            <div className="space-y-2 text-[10px]">
              <div className="ml-auto w-fit rounded-lg rounded-br-sm bg-royal-2 px-2.5 py-1.5 text-white">Explain neural networks simply</div>
              <div className="w-[85%] rounded-lg rounded-bl-sm bg-white/10 px-2.5 py-1.5 text-white/80">Think of it as layers of tiny decision-makers that learn patterns…</div>
              <div className="ml-auto w-fit rounded-lg rounded-br-sm bg-royal-2 px-2.5 py-1.5 text-white">Give an example</div>
              <div className="flex w-12 gap-1 rounded-lg bg-white/10 px-2.5 py-2"><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold" /><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold [animation-delay:.15s]" /><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold [animation-delay:.3s]" /></div>
            </div>
          </Window>
        </Frame>
      )
    case 'scatter':
      return (
        <Frame>
          <Window title="model.ipynb">
            <svg viewBox="0 0 200 100" className="w-full">
              {Array.from({ length: 34 }).map((_, i) => {
                const x = (i * 37) % 190 + 5, y = (i * 53) % 90 + 5, good = y > x * 0.45
                return <circle key={i} cx={x} cy={y} r="3" fill={good ? '#4F8BFF' : '#FFD21F'} opacity=".9" />
              })}
              <line x1="0" y1="0" x2="200" y2="90" stroke="#fff" strokeDasharray="4 4" strokeOpacity=".6" />
            </svg>
            <div className="mt-2 flex justify-between text-[10px] text-white/60"><span>accuracy</span><span className="text-gold">evaluated on test set</span></div>
          </Window>
        </Frame>
      )
    case 'grid':
      return (
        <Frame>
          <div className="flex items-center gap-4">
            <div className="grid grid-cols-7 gap-0.5 rounded-lg bg-white/5 p-2">
              {Array.from({ length: 49 }).map((_, i) => {
                const on = [3, 9, 10, 17, 24, 31, 38, 44, 45, 46, 47].includes(i)
                return <span key={i} className={`h-3 w-3 rounded-[2px] ${on ? 'bg-white' : 'bg-white/10'}`} />
              })}
            </div>
            <div className="space-y-1.5">
              {[1, 7, 4].map((d, i) => (
                <div key={d} className="flex items-center gap-2 text-[11px] text-white/70">
                  <span className="w-3 font-bold">{d}</span>
                  <div className="h-2 w-24 rounded bg-white/10"><div className={`h-2 rounded ${i === 0 ? 'bg-gold' : 'bg-royal-2'}`} style={{ width: ['92%', '6%', '2%'][i] }} /></div>
                </div>
              ))}
            </div>
          </div>
        </Frame>
      )
    case 'api':
      return (
        <Frame>
          <Window title="POST /predict">
            <pre className="font-mono text-[10px] leading-relaxed text-white/80">
{`{
  `}<span className="text-gold">"status"</span>{`: `}<span className="text-emerald-300">200</span>{`,
  `}<span className="text-gold">"label"</span>{`: `}<span className="text-sky-300">"stop_sign"</span>{`,
  `}<span className="text-gold">"confidence"</span>{`: `}<span className="text-emerald-300">0.97</span>{`
}`}
            </pre>
          </Window>
        </Frame>
      )
    case 'flow':
      return (
        <Frame>
          <div className="flex items-center gap-2">
            {['Input', 'AI', 'Format', 'Publish'].map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`rounded-lg px-3 py-2 text-[11px] font-semibold ${i === 1 ? 'bg-gold text-navy' : 'glass text-white'}`}>{s}</div>
                {i < 3 && <span className="h-px w-4 bg-white/40" />}
              </div>
            ))}
          </div>
        </Frame>
      )
    case 'terminal':
      return (
        <Frame>
          <Window title="library.cpp">
            <pre className="font-mono text-[10px] leading-relaxed text-white/80">
<span className="text-sky-300">class</span>{` Book {
  string title;
  `}<span className="text-sky-300">bool</span>{` issued;
`}<span className="text-sky-300">public</span>{`:
  `}<span className="text-sky-300">void</span>{` `}<span className="text-gold">issue</span>{`();
};
> Book issued ✓`}
            </pre>
          </Window>
        </Frame>
      )
    case 'browser':
    case 'portfolio':
      return (
        <Frame dark={false}>
          <div className="w-full max-w-[300px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
            <div className="flex items-center gap-1.5 border-b border-slate-100 px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-slate-300" /><span className="h-2 w-2 rounded-full bg-slate-300" /><span className="h-2 w-2 rounded-full bg-slate-300" />
              <span className="ml-2 h-3 flex-1 rounded bg-slate-100" />
            </div>
            {type === 'browser' ? (
              <div className="p-3">
                <div className="mb-3 rounded-lg bg-gradient-to-r from-royal to-royal-2 p-3">
                  {bar('60%', 'bg-white/80')}<div className="mt-1.5">{bar('40%', 'bg-white/40')}</div>
                  <div className="mt-2 h-3 w-12 rounded bg-gold" />
                </div>
                <div className="grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <div key={i} className="h-10 rounded bg-mist" />)}</div>
              </div>
            ) : (
              <div className="flex gap-3 p-3">
                <div className="h-14 w-14 shrink-0 rounded-full bg-gradient-to-br from-royal to-gold" />
                <div className="flex-1 space-y-1.5">{bar('70%', 'bg-navy/70')}{bar('90%', 'bg-slate-200')}{bar('50%', 'bg-slate-200')}
                  <div className="grid grid-cols-2 gap-1.5 pt-1"><div className="h-8 rounded bg-mist" /><div className="h-8 rounded bg-mist" /></div>
                </div>
              </div>
            )}
          </div>
        </Frame>
      )
    case 'bars':
      return (
        <Frame>
          <Window title="campaign-report">
            <div className="flex h-20 items-end gap-1.5">
              {[30, 45, 38, 60, 52, 75, 68, 88].map((h, i) => (
                <div key={i} className={`flex-1 rounded-t ${i === 7 ? 'bg-gold' : 'bg-royal-2'}`} style={{ height: `${h}%` }} />
              ))}
            </div>
            <div className="mt-2 grid grid-cols-3 gap-1.5">{['Traffic', 'Leads', 'CTR'].map((k) => <div key={k} className="rounded bg-white/5 px-1.5 py-1 text-[9px] text-white/60">{k}</div>)}</div>
          </Window>
        </Frame>
      )
    case 'seo':
    default:
      return (
        <Frame>
          <Window title="seo-audit">
            <div className="space-y-2">
              {[['Meta tags', 'bg-emerald-400'], ['Page speed', 'bg-gold'], ['Mobile', 'bg-emerald-400'], ['Backlinks', 'bg-red-400']].map(([k, c]) => (
                <div key={k} className="flex items-center justify-between text-[10px] text-white/70"><span>{k}</span><span className={`h-2 w-2 rounded-full ${c}`} /></div>
              ))}
            </div>
          </Window>
        </Frame>
      )
  }
}
