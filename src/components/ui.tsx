"use client";

import { ReactNode } from "react";

export function Input({
  label,
  required,
  ...props
}: {
  label: string;
  required?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-zinc-300">
        {label}
        {required && <span className="text-accent ml-1">*</span>}
      </label>
      <input
        {...props}
        className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-zinc-100 placeholder:text-zinc-600 text-sm"
      />
    </div>
  );
}

export function Textarea({
  label,
  required,
  hint,
  ...props
}: {
  label: string;
  required?: boolean;
  hint?: string;
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-zinc-300">
        {label}
        {required && <span className="text-accent ml-1">*</span>}
      </label>
      {hint && <p className="text-xs text-muted">{hint}</p>}
      <textarea
        {...props}
        className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-zinc-100 placeholder:text-zinc-600 text-sm min-h-[100px] resize-y"
      />
    </div>
  );
}

export function Select({
  label,
  required,
  options,
  ...props
}: {
  label: string;
  required?: boolean;
  options: { value: string; label: string }[];
} & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-zinc-300">
        {label}
        {required && <span className="text-accent ml-1">*</span>}
      </label>
      <select
        {...props}
        className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-zinc-100 text-sm appearance-none cursor-pointer"
      >
        <option value="">Seleccionar...</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function RadioGroup({
  label,
  required,
  name,
  options,
  value,
  onChange,
}: {
  label: string;
  required?: boolean;
  name: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-zinc-300">
        {label}
        {required && <span className="text-accent ml-1">*</span>}
      </label>
      <div className="space-y-2">
        {options.map((o) => (
          <label
            key={o.value}
            className="flex items-center gap-3 p-3 rounded-xl border border-border hover:border-border-light bg-surface/50 hover:bg-surface cursor-pointer transition-all"
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
            />
            <span className="text-sm text-zinc-300">{o.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

export function CheckboxGroup({
  label,
  required,
  options,
  values,
  onChange,
}: {
  label: string;
  required?: boolean;
  options: { value: string; label: string }[];
  values: string[];
  onChange: (values: string[]) => void;
}) {
  const toggle = (val: string) => {
    if (values.includes(val)) {
      onChange(values.filter((v) => v !== val));
    } else {
      onChange([...values, val]);
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-zinc-300">
        {label}
        {required && <span className="text-accent ml-1">*</span>}
      </label>
      <div className="space-y-2">
        {options.map((o) => (
          <label
            key={o.value}
            className="flex items-center gap-3 p-3 rounded-xl border border-border hover:border-border-light bg-surface/50 hover:bg-surface cursor-pointer transition-all"
          >
            <input
              type="checkbox"
              checked={values.includes(o.value)}
              onChange={() => toggle(o.value)}
            />
            <span className="text-sm text-zinc-300">{o.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

export function FileUpload({
  label,
  hint,
  accept,
  file,
  onChange,
}: {
  label: string;
  hint?: string;
  accept?: string;
  file: File | null;
  onChange: (file: File | null) => void;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-zinc-300">
        {label}
      </label>
      {hint && <p className="text-xs text-muted">{hint}</p>}
      <div className="relative">
        <input
          type="file"
          accept={accept}
          onChange={(e) => onChange(e.target.files?.[0] ?? null)}
          className="w-full text-sm text-zinc-400 file:mr-4 file:rounded-lg file:border file:border-border file:bg-surface file:px-4 file:py-2 file:text-sm file:text-zinc-300 hover:file:bg-surface-hover cursor-pointer"
        />
        {file && (
          <div className="mt-2 flex items-center gap-2 text-xs text-success">
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
          </div>
        )}
      </div>
    </div>
  );
}

export function InfoBox({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-accent/20 bg-accent/5 p-4">
      <p className="text-sm text-accent-light leading-relaxed">{children}</p>
    </div>
  );
}

export function SectionTitle({
  number,
  title,
  subtitle,
}: {
  number: number;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-2">
        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent-dark/30 text-accent text-sm font-mono font-bold">
          {number}
        </span>
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-50">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="text-sm text-muted ml-11">{subtitle}</p>
      )}
    </div>
  );
}
