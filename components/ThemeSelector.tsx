'use client';

type ThemeSelectorProps = {
  value: "light" | "dark";
  onChange: (val: "light" | "dark") => void;
};

export default function ThemeSelector({ value, onChange }: ThemeSelectorProps) {
  return (
    <div className="inline-flex rounded-md border border-slate-200 bg-slate-100 p-1">
      <button
        type="button"
        onClick={() => onChange('light')}
        className={`rounded px-3 py-1.5 text-sm font-bold transition ${
          value === 'light'
            ? 'bg-white text-slate-950 shadow-sm'
            : 'text-slate-500 hover:text-slate-800'
        }`}
      >
       Light
      </button>

      <button
        type="button"
        onClick={() => onChange('dark')}
        className={`rounded px-3 py-1.5 text-sm font-bold transition ${
          value === 'dark'
            ? 'bg-slate-950 text-white shadow-sm'
            : 'text-slate-500 hover:text-slate-800'
        }`}
      >
        Dark
      </button>
    </div>
  );
}
