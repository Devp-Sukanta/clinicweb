export default function LoadingSkeleton({ rows = 6 }) {
  return (
    <div className="bg-white rounded-2xl border overflow-hidden animate-pulse">

      <div className="grid grid-cols-5 gap-4 p-5 bg-slate-50 border-b">

        <div className="h-5 bg-slate-200 rounded"></div>
        <div className="h-5 bg-slate-200 rounded"></div>
        <div className="h-5 bg-slate-200 rounded"></div>
        <div className="h-5 bg-slate-200 rounded"></div>
        <div className="h-5 bg-slate-200 rounded"></div>

      </div>

      {Array.from({ length: rows }).map((_, i) => (

        <div
          key={i}
          className="grid grid-cols-5 gap-4 items-center p-5 border-b"
        >

          <div className="w-14 h-14 rounded-lg bg-slate-200"></div>

          <div className="space-y-2">
            <div className="h-4 w-52 bg-slate-200 rounded"></div>
            <div className="h-3 w-28 bg-slate-100 rounded"></div>
          </div>

          <div className="h-7 w-24 rounded-full bg-slate-200"></div>

          <div className="h-4 w-24 bg-slate-200 rounded"></div>

          <div className="flex justify-center gap-3">

            <div className="w-10 h-10 rounded-lg bg-slate-200"></div>

            <div className="w-10 h-10 rounded-lg bg-slate-200"></div>

          </div>

        </div>

      ))}

    </div>
  );
}