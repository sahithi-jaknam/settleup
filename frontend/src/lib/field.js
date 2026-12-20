/** Shared class strings for form fields (Input, Select, textareas). */
export const fieldBase =
  'block w-full rounded-xl border bg-white text-slate-900 placeholder:text-slate-400 ' +
  'shadow-[0_1px_2px_rgb(15_23_42/0.04)] transition-[border-color,box-shadow] duration-150 ' +
  'focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500'

export const fieldState = (error) =>
  error
    ? 'border-debt-500 focus:border-debt-500 focus:ring-debt-500/15'
    : 'border-slate-200 hover:border-slate-300 focus:border-brand-500 focus:ring-brand-500/15'
