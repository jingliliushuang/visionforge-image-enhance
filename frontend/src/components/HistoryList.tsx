import type { EnhanceResult } from "../services/api";

type HistoryListProps = {
  items: EnhanceResult[];
  onSelect: (item: EnhanceResult) => void;
};

export function HistoryList({ items, onSelect }: HistoryListProps) {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        处理完成的图片将显示在这里。
      </div>
    );
  }

  return (
    <div className="history-list">
      {items.slice(0, 6).map((item) => (
        <button
          className="history-item"
          key={item.id}
          onClick={() => onSelect(item)}
        >
          <img src={item.result_url} alt={item.filename} />
          <div>
            <strong>{item.filename}</strong>
            <span>{item.algorithm}</span>
          </div>
        </button>
      ))}
    </div>
  );
}
