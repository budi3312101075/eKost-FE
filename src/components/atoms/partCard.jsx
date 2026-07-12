import { getOverallStatus } from "../../utils/Utils";
import Badge from "./badge";

export const PartCard = ({ part, onOpen }) => {
  const overallStatus = getOverallStatus(part.mrpByMonth, part.dos);
  const accentColor = overallStatus === "warning" ? "#F59E0B" : "#10B981";

  return (
    <div
      onClick={() => onOpen(part)}
      className="bg-white border border-gray-200 rounded-2xl p-5 cursor-pointer flex flex-col h-full transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
      style={{ borderTop: `4px solid ${accentColor}` }}
    >
      {/* Top row */}
      <div className="flex justify-between items-start">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="text-xs font-bold text-gray-500 font-mono bg-gray-100 px-2 py-0.5 rounded">
              {part.partcode}
            </span>
            <Badge status={overallStatus} />
          </div>
          <h3 className="m-0 text-sm font-bold text-gray-900 mt-3">
            {part.partname}
          </h3>
          <p className="mt-0.5 text-xs text-gray-400 truncate max-w-xs">
            {part.vendorName}
          </p>
        </div>
      </div>
      {/* Stats mini row */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "DOS", value: part.dos, unit: "days" },
          { label: "Lead Time", value: part.leadTime, unit: "days" },
          {
            label: "Opening Stock",
            value: part.openingStock.toLocaleString(),
            unit: part.bomUnit,
          },
        ].map((s) => (
          <div key={s.label} className="bg-gray-50 rounded-lg p-2">
            <div
              className="text-gray-400 font-semibold uppercase tracking-wider mb-0.5"
              style={{ fontSize: 10 }}
            >
              {s.label}
            </div>
            <div className="text-sm font-bold text-gray-900">
              {s.value}{" "}
              <span className="text-xs font-normal text-gray-400">
                {s.unit}
              </span>
            </div>
          </div>
        ))}
      </div>
      {/* Monthly DOS pills */}
      <div className="my-3">
        <div
          className="text-gray-400 font-semibold uppercase tracking-wider mb-1.5"
          style={{ fontSize: 10 }}
        >
          Monthly DOS
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {part.mrpByMonth.map((m) => {
            const dosVal = Number(m.dos);
            const dosMaster = Number(part.dos) || 0;
            const isBad = dosVal < dosMaster;
            return (
              <div
                key={m.month}
                className="rounded-md px-2.5 py-1 text-center"
                style={{
                  background: isBad ? "#FEE2E2" : "#D1FAE5",
                  border: `1px solid ${isBad ? "#FCA5A5" : "#6EE7B7"}`,
                }}
              >
                <div
                  className="font-semibold"
                  style={{ fontSize: 10, color: isBad ? "#991B1B" : "#065F46" }}
                >
                  {m.month.slice(5)}/{m.month.slice(0, 4)}
                </div>
                <div
                  className="font-extrabold"
                  style={{ fontSize: 12, color: isBad ? "#991B1B" : "#065F46" }}
                >
                  {m.dos.toFixed(1)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-auto border-t border-gray-100 pt-2.5 flex justify-end">
        <span className="text-xs text-blue-600 font-semibold flex items-center gap-1">
          View details →
        </span>
      </div>
    </div>
  );
};
