import { forwardRef } from 'react';

export const Input = forwardRef(({
  label,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  required = false,
  disabled = false,
  error,
  className = '',
  ...props
}, ref) => {
  const inputId = `input-${label.toLowerCase().replace(/\s+/g, '-')}`;
  
  return (
    <label className="text-sm font-bold text-slate-700">
      {label}
      <input
        ref={ref}
        id={inputId}
        type={type}
        className={`mt-2 w-full rounded-none border border-[#ead2b5] px-4 py-3 text-sm outline-none focus:border-[#8b4f24] focus:ring-4 focus:ring-[#8b4f24]/20 disabled:bg-slate-50 disabled:cursor-not-allowed ${error ? 'border-red-300 focus:border-red-400 focus:ring-red-200' : ''} ${className}`}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        {...props}
      />
      {error && <p className="mt-1 text-xs font-semibold text-red-600">{error}</p>}
    </label>
  );
});

Input.displayName = 'Input';

export const Select = forwardRef(({
  label,
  value,
  onChange,
  options = [],
  placeholder = '',
  required = false,
  disabled = false,
  error,
  className = '',
  ...props
}, ref) => {
  const selectId = `select-${label.toLowerCase().replace(/\s+/g, '-')}`;
  
  return (
    <label className="text-sm font-bold text-slate-700">
      {label}
      <select
        ref={ref}
        id={selectId}
        className={`mt-2 w-full rounded-none border border-[#ead2b5] px-4 py-3 text-sm outline-none focus:border-[#8b4f24] focus:ring-4 focus:ring-[#8b4f24]/20 disabled:bg-slate-50 disabled:cursor-not-allowed ${error ? 'border-red-300 focus:border-red-400 focus:ring-red-200' : ''} ${className}`}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        {...props}
      >
        {placeholder && <option value="" disabled>{placeholder}</option>}
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {error && <p className="mt-1 text-xs font-semibold text-red-600">{error}</p>}
    </label>
  );
});

Select.displayName = 'Select';