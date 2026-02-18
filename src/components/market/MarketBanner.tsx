import type { MarketSnapshot } from '../../types/feed';

interface Props {
  data: MarketSnapshot | null;
  isLoading: boolean;
}

interface TickerItem {
  label: string;
  value: string;
  change?: string;
  color: string;
}

function formatTicker(data: MarketSnapshot): TickerItem[] {
  const items: TickerItem[] = [];

  if (data.sp500) {
    const c = data.sp500.changePercent;
    items.push({
      label: 'S&P500',
      value: data.sp500.price.toFixed(1),
      change: `${c >= 0 ? '+' : ''}${c.toFixed(2)}%`,
      color: c >= 0 ? 'text-duo-green' : 'text-duo-red',
    });
  }

  if (data.nasdaq) {
    const c = data.nasdaq.changePercent;
    items.push({
      label: 'NASDAQ',
      value: data.nasdaq.price.toFixed(1),
      change: `${c >= 0 ? '+' : ''}${c.toFixed(2)}%`,
      color: c >= 0 ? 'text-duo-green' : 'text-duo-red',
    });
  }

  if (data.tsla) {
    const c = data.tsla.changePercent;
    items.push({
      label: 'TSLA',
      value: `$${data.tsla.price.toFixed(1)}`,
      change: `${c >= 0 ? '+' : ''}${c.toFixed(2)}%`,
      color: c >= 0 ? 'text-duo-green' : 'text-duo-red',
    });
  }

  if (data.nvda) {
    const c = data.nvda.changePercent;
    items.push({
      label: 'NVDA',
      value: `$${data.nvda.price.toFixed(1)}`,
      change: `${c >= 0 ? '+' : ''}${c.toFixed(2)}%`,
      color: c >= 0 ? 'text-duo-green' : 'text-duo-red',
    });
  }

  if (data.vix != null) {
    const vixColor = data.vix > 25 ? 'text-duo-red' : data.vix > 18 ? 'text-duo-gold' : 'text-duo-green';
    items.push({
      label: 'VIX',
      value: data.vix.toFixed(1),
      color: vixColor,
    });
  }

  if (data.usdJpy != null) {
    items.push({
      label: 'USD/JPY',
      value: `¥${data.usdJpy.toFixed(1)}`,
      color: 'text-duo-blue',
    });
  }

  if (data.fearGreedIndex) {
    const fg = data.fearGreedIndex;
    const fgColor = fg.value >= 60 ? 'text-duo-green' : fg.value <= 40 ? 'text-duo-red' : 'text-duo-gold';
    items.push({
      label: 'F&G',
      value: `${fg.value}`,
      change: fg.label,
      color: fgColor,
    });
  }

  return items;
}

export function MarketBanner({ data, isLoading }: Props) {
  if (isLoading && !data) {
    return (
      <div className="h-10 flex items-center justify-center">
        <div className="flex gap-1.5">
          <span className="w-1.5 h-1.5 bg-duo-text-muted rounded-full animate-bounce" />
          <span className="w-1.5 h-1.5 bg-duo-text-muted rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
          <span className="w-1.5 h-1.5 bg-duo-text-muted rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
        </div>
      </div>
    );
  }

  if (!data) return null;

  const items = formatTicker(data);
  if (items.length === 0) return null;

  return (
    <div className="overflow-x-auto scrollbar-hide">
      <div className="flex items-center gap-4 px-4 py-2 min-w-max">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-1.5 text-xs whitespace-nowrap">
            <span className="text-duo-text-muted font-bold">{item.label}</span>
            <span className={`font-bold ${item.color}`}>{item.value}</span>
            {item.change && (
              <span className={`${item.color} text-[10px]`}>{item.change}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
