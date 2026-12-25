/** Group modules by where each starts in the five-month program. */
const stages = [
  { label: "Platform & ML", from: 1, d: "M12 2 1.8 7 12 12 22.2 7 12 2ZM2 12l10 5 10-5M2 17l10 5 10-5" },
  { label: "LLMs & RAG", from: 4, d: "M12 21c-3-2-6-3-10-2V4c4-1 7 0 10 2 3-2 6-3 10-2v15c-4-1-7 0-10 2ZM12 6v15M5 8l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1" },
  { label: "GPU serving", from: 6, d: "M5 5h14v14H5zM9 9h6v6H9zM8 2v3m4-3v3m4-3v3M8 19v3m4-3v3m4-3v3M2 8h3m-3 4h3m-3 4h3M19 8h3m-3 4h3m-3 4h3" },
  { label: "AI agents", from: 7, d: "M12 3v4m-2-4h4M6 7h12a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3ZM8 12v2m8-2v2m-6 3h4M1 12v3m22-3v3" },
  { label: "AI operations", from: 9, d: "M2 12h5l3-8 4 16 3-8h5M4 7a10 10 0 0 1 15-2M5 19a10 10 0 0 0 15-2" },
];
export function monthFor(n: number) {
  return stages.filter(stage => stage.from <= n).length;
}

export function MonthMap({selected, choose}: {selected: number; choose: (value:number)=>void}) {
  return (
    <div className="monthPicker" role="group" aria-label="Filter curriculum by month">
      {stages.map(({label,d},i) => (
        <button key={label} type="button" data-month={i+1}
          aria-pressed={selected===i+1} onClick={()=>choose(selected===i+1 ? 0 : i+1)}>
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d}/></svg>
          <span>Month {i+1}</span>
          <strong>{label}</strong>
        </button>
      ))}
    </div>
  );
}
