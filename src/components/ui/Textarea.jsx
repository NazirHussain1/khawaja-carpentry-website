import { forwardRef } from 'react';

export const Textarea = forwardRef(({
  label,
  value,
  onChange,
  placeholder = '',
  required = false,
  disabled = false,
  error,
  rows = 4,
  className = '',
  ...props
}, ref) => {
  const textareaId = `textarea-${label.toLowerCase().replace(/\s+/g, '-')}`;
  
  return (
    <label className="text-sm font-bold text-slate-700">
      {label}
      <textarea
        ref={ref}
        id={textareaId}
        className={`mt-2 min-h-[100px] w-full rounded-none border border-[#ead2b5] px-4 py-3 text-sm outline-none focus:border-[#8b4f24] focus:ring-4 focus:ring-[#8b4f24]/20 disabled:bg-slate-50 disabled:cursor-not-allowed resize-y ${error ? 'border-red-300 focus:border-red-400 focus:ring-red-200' : ''} ${className}`}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        rows={rows}
        {...props}
      />
      {error && <p className="mt-1 text-xs font-semibold text-red-600">{error}</p>}
    </label>
  );
});

Textarea.displayName = 'Textarea';