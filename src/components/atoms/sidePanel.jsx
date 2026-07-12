export const SideSection = ({ title, color, children }) => {
  return (
    <div>
      <div
        className="px-4 py-2.5 text-[13px] font-bold text-white uppercase tracking-widest"
        style={{ background: color }}
      >
        {title}
      </div>
      {children}
    </div>
  );
};

export const SideRow = ({ label, value, unit, valueStyle }) => {
  return (
    <div className="flex justify-between items-center px-4 py-1.5 border-b border-gray-200 gap-2">
      <span className="text-xs text-gray-400 flex-shrink-0">{label}</span>
      <span
        className="text-xs font-semibold text-gray-900 text-right break-words"
        style={valueStyle}
      >
        {value || "–"}
        {unit && (
          <span className="text-xs text-gray-400 font-normal ml-0.5">
            {unit}
          </span>
        )}
      </span>
    </div>
  );
};
