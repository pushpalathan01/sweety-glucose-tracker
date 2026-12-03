const Logo = ({ light = false }) => (
  <div className="flex items-center gap-2">
    <span
      className={`flex h-9 w-9 items-center justify-center rounded-xl ${
        light ? "bg-white/15" : "bg-teal-600"
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="currentColor">
        <path d="M12 2.5c-3.5 4.4-6 7.5-6 11a6 6 0 0 0 12 0c0-3.5-2.5-6.6-6-11z" />
      </svg>
    </span>
    <span
      className={`text-xl font-bold tracking-tight ${light ? "text-white" : "text-slate-900"}`}
    >
      Sweety
    </span>
  </div>
);

export default Logo;