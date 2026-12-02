import { categories, seniorities } from "../data/jobs";

type FiltersPanelProps = {
  category: string;
  seniority: string;
  remoteOnly: boolean;
  activeCount: number;
  onCategoryChange: (value: string) => void;
  onSeniorityChange: (value: string) => void;
  onRemoteChange: (value: boolean) => void;
  onClear: () => void;
};

const radioClass = "size-4 accent-brand";

export default function FiltersPanel({
  category,
  seniority,
  remoteOnly,
  activeCount,
  onCategoryChange,
  onSeniorityChange,
  onRemoteChange,
  onClear,
}: FiltersPanelProps) {
  return (
    <div className="space-y-6">
      <fieldset>
        <legend className="mb-2.5 border-b-2 border-highlight pb-1 text-sm font-bold">
          Workplace
        </legend>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-muted">
          <input
            type="checkbox"
            checked={remoteOnly}
            onChange={(event) => onRemoteChange(event.target.checked)}
            className={radioClass}
          />
          Remote only
        </label>
      </fieldset>

      <fieldset>
        <legend className="mb-2.5 border-b-2 border-highlight pb-1 text-sm font-bold">
          Level
        </legend>
        <div className="space-y-2">
          {["All levels", ...seniorities].map((option) => (
            <label
              key={option}
              className="flex cursor-pointer items-center gap-2 text-sm text-muted"
            >
              <input
                type="radio"
                name="seniority"
                value={option}
                checked={seniority === option}
                onChange={() => onSeniorityChange(option)}
                className={radioClass}
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2.5 border-b-2 border-highlight pb-1 text-sm font-bold">
          Discipline
        </legend>
        <div className="space-y-2">
          {["All categories", ...categories].map((option) => (
            <label
              key={option}
              className="flex cursor-pointer items-center gap-2 text-sm text-muted"
            >
              <input
                type="radio"
                name="category"
                value={option}
                checked={category === option}
                onChange={() => onCategoryChange(option)}
                className={radioClass}
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <button
        type="button"
        onClick={onClear}
        disabled={activeCount === 0}
        className="border-2 border-ink px-3 py-1.5 text-sm font-semibold transition-colors enabled:hover:bg-highlight enabled:hover:text-ink enabled:hover:shadow-hard-sm disabled:border-line disabled:text-muted"
      >
        Clear filters
      </button>
    </div>
  );
}
