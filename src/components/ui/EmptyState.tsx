import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
}

function EmptyState({
  title,
  description,
  icon,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#DCE8DF] bg-[#FCFBF8] px-6 py-12 text-center">
      {icon && (
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DCE8DF] text-[#71977C]">
          {icon}
        </div>
      )}

      <h3 className="text-base font-semibold text-[#343B35]">
        {title}
      </h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-[#858B85]">
        {description}
      </p>

      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export default EmptyState;