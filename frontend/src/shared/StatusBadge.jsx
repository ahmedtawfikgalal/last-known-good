const LABELS = {
  running: "● Running",
  stopped: "■ Stopped",
  fault: "▲ Fault",
};

export default function StatusBadge({ status }) {
  console.log("render: StatusBadge");

  return <span className={`status-${status}`}>{LABELS[status] ?? "? Unknown"}</span>;
}