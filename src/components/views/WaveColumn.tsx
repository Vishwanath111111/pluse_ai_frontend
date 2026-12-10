'use client';

import { TimelineTrendItem, TrendRowItem } from './TrendRowItem';

interface WaveColumnProps {
    title: string;
    isLatest?: boolean;
    trends: TimelineTrendItem[];
    selectedTrendId?: string | null;
    onSelectTrend: (trend: TimelineTrendItem) => void;
}

export function WaveColumn({
    title,
    isLatest,
    trends,
    selectedTrendId,
    onSelectTrend,
}: WaveColumnProps) {
    return (
        <div className="w-[320px] shrink-0 bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-xl overflow-hidden flex flex-col">
            <div className="px-4 py-3 border-b border-[#E2E8F0] dark:border-[#334155] flex items-center justify-between bg-[#F8FAFC] dark:bg-[#0F172A]/60">
                <div className="flex items-center gap-2">
                    {isLatest && (
                        <span className="w-2 h-2 rounded-full bg-[#E11D48] shrink-0" />
                    )}
                    <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        {title}
                    </span>
                </div>
                <span className="text-[11px] font-mono text-[#475569] dark:text-[#94A3B8]">
                    {trends.length} {trends.length === 1 ? 'Trend' : 'Trends'}
                </span>
            </div>

            <div>
                {trends.map((trend, idx) => (
                    <TrendRowItem
                        key={trend.id}
                        rank={idx + 1}
                        trend={trend}
                        isSelected={selectedTrendId === trend.id}
                        onClick={() => onClickTrend(trend, onSelectTrend)}
                    />
                ))}
            </div>
        </div>
    );
}

function onClickTrend(
    trend: TimelineTrendItem,
    onSelectTrend: (t: TimelineTrendItem) => void
) {
    onSelectTrend(trend);
}