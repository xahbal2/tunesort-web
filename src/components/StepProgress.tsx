interface Step {
  label: string;
  done: boolean;
  active: boolean;
}

export default function StepProgress({ steps }: { steps: Step[] }) {
  return (
    <div className="flex items-center gap-2">
      {steps.map((step, i) => (
        <div key={step.label} className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <div
              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                step.done
                  ? "bg-emerald-600 text-white"
                  : step.active
                    ? "border-2 border-emerald-500 text-emerald-500"
                    : "border border-gray-700 text-gray-600"
              }`}
            >
              {step.done ? "\u2713" : i + 1}
            </div>
            <span
              className={`text-sm ${
                step.done
                  ? "text-emerald-400"
                  : step.active
                    ? "text-gray-200"
                    : "text-gray-600"
              }`}
            >
              {step.label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div
              className={`h-px w-8 ${step.done ? "bg-emerald-600" : "bg-gray-800"}`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
