'use client';

import { Zap, Clock, TrendingUp } from 'lucide-react';

export interface HighlightTrendItem {
    id: string;
    event_id?: string | null;
    wave_id?: string | null;
    title: string;
    virality_score: number;
    detected_at: string;
}

interface HighlightsStripProps {
    trends: HighlightTrendItem[];
    onSelectTrend?: (trend: HighlightTrendItem) => void;
}

export function HighlightsStrip({ trends, onSelectTrend }: HighlightsStripProps) {
    if (trends.length === 0) return null;

    // 1. New in Latest Wave
    const latestWaveId = trends[0]?.wave_id;
    const newInLatest = trends
        .filter((t) => (latestWaveId ? t.wave_id === latestWaveId : true))
        .slice(0, 3);

    const latestTime = trends[0]?.detected_at
        ? new Date(trends[0].detected_at).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
        }) + ' IST'
        : 'Latest';

    // 2. Longest Trending (grouped by event_id or title across waves)
    const durationMap = new Map<string, { trend: HighlightTrendItem; count: number }>();
    for (const t of trends) {
        const key = t.event_id || t.title.toLowerCase();
        const existing = durationMap.get(key);
        if (existing) {
            existing.count += 1;
        } else {
            durationMap.set(key, { trend: t, count: 1 });
        }
    }
    const longestTrending = Array.from(durationMap.values())
        .sort((a, b) => b.count - a.count || b.trend.virality_score - a.trend.virality_score)
        .slice(0, 3);

    // 3. Top Viral & Commercial
    const topViral = [...trends]
        .sort((a, b) => b.virality_score - a.virality_score)
        .slice(0, 3);

    return (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {/* Card 1: New in Latest Wave */}
            <div className="bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                        <Zap className="w-4 h-4 text-[#059669]" />
                        <span>New in Latest Wave</span>
                    </div>
                    <span className="text-xs font-mono text-[#475569] dark:text-[#94A3B8]">
                        {latestTime}
                    </span>
                </div>
                <div className="space-y-2.5">
                    {newInLatest.map((t) => (
                        <button
                            key={t.id}
                            onClick={() => onSelectTrend?.(t)}
                            className="w-full flex items-center justify-between gap-2 text-left text-[13px] text-[#0F172A] dark:text-[#F8FAFC] hover:text-[#E11D48] transition-colors cursor-pointer"
                        >
                            <span className="truncate font-medium">{t.title}</span>
                            <span className="px-1.5 py-0.5 rounded bg-[#D1FAE5] text-[#005137] font-mono text-[11px] font-semibold shrink-0">
                                NEW
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Card 2: Longest Trending */}
            <div className="bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                        <Clock className="w-4 h-4 text-[#2563EB]" />
                        <span>Longest Trending</span>
                    </div>
                    <span className="text-xs font-mono text-[#475569] dark:text-[#94A3B8]">
                        24h Span
                    </span>
                </div>
                <div className="space-y-2.5">
                    {longestTrending.map(({ trend, count }) => (
                        <button
                            key={trend.id}
                            onClick={() => onSelectTrend?.(trend)}
                            className="w-full flex items-center justify-between gap-2 text-left text-[13px] text-[#0F172A] dark:text-[#F8FAFC] hover:text-[#E11D48] transition-colors cursor-pointer"
                        >
                            <span className="truncate font-medium">{trend.title}</span>
                            <span className="px-1.5 py-0.5 rounded bg-[#EEF0FF] text-[#003EA8] font-mono text-[11px] font-semibold shrink-0">
                                {count} {count === 1 ? 'hr' : 'hrs'}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Card 3: Top Viral & Commercial */}
            <div className="bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                        <TrendingUp className="w-4 h-4 text-[#EA580C]" />
                        <span>Top Viral &amp; Commercial</span>
                    </div>
                    <span className="text-xs font-mono text-[#475569] dark:text-[#94A3B8]">
                        Score /100
                    </span>
                </div>
                <div className="space-y-2.5">
                    {topViral.map((t) => (
                        <button
                            key={t.id}
                            onClick={() => onSelectTrend?.(t)}
                            className="w-full flex items-center justify-between gap-2 text-left text-[13px] text-[#0F172A] dark:text-[#F8FAFC] hover:text-[#E11D48] transition-colors cursor-pointer"
                        >
                            <span className="truncate font-medium">{t.title}</span>
                            <span className="px-1.5 py-0.5 rounded bg-[#FFEDE7] text-[#A73A00] font-mono text-[11px] font-semibold shrink-0">
                                {t.virality_score}/100
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}