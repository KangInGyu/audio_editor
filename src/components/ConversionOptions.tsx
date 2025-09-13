interface ConversionOptionsProps {
  options: Array<{
    value: string;
    label: string;
  }>;
  selected: string;
  onChange: (value: string) => void;
}

export default function ConversionOptions({ options, selected, onChange }: ConversionOptionsProps) {
  return (
    <div className="w-full max-w-xs">
      <select
        className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
        value={selected}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}