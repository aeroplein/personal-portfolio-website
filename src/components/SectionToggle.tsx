/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface SectionToggleProps<T extends string> {
  options: { label: string; value: T }[];
  value: T;
  onChange: (value: T) => void;
}

export default function SectionToggle<T extends string>({ options, value, onChange }: SectionToggleProps<T>) {
  return (
    <div className="flex justify-center mb-10">
      <div className="inline-flex flex-wrap justify-center gap-1 rounded-full bg-soft-wisteria border border-thistle/40 p-1">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
            className={`px-5 py-2 rounded-full font-serif text-sm transition-all cursor-pointer ${
              value === option.value
                ? 'bg-mulberry text-ivory shadow-md font-semibold'
                : 'text-deep-plum/80 font-medium hover:bg-ivory'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
