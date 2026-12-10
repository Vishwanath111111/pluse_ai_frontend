'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TimelineTrendItem } from './TrendRowItem';
import { WaveColumn } from './WaveColumn';

interface TrendsTimelineBoardProps {
    trends: TimelineTrendItem[];
    cityLabel: string;
    selectedTrendId?: string | null;
    onSelectTrend: (trend: TimelineTrendItem) => void;
}

interface WaveGroup {
    key: string;
    label: string;
    trends: TimelineTrendItem[];
}

const TIME_BUCKETS = [
    { key: 'latest', label: 'Latest', minMins: 0, maxMins: 30 },
    { key: '30m', label: '30 min', minMins: 30, maxMins: 60 },
    { key: '1h', label: '1 hr', minMins: 60, maxMins: 120 },
    { key: '2h', label: '2 hr', minMins: 120, maxMins: 180 },
    { key: '3h', label: '3 hr', minMins: 180, maxMins: 240 },
    { key: '4h', label: '4 hr', minMins: 240, maxMins: 300 },
    { key: '5h', label: '5 hr', minMins: 300, maxMins: 360 },
];

function groupTrendsByWave(
    trends: TimelineTrendItem[],
    now: number | null
): WaveGroup[] {
    if (!now) return [];

    const bucketMap = new Map<string, TimelineTrendItem[]>();
    for (const b of TIME_BUCKETS) {
        bucketMap.set(b.key, []);
    }

    for (const t of trends) {
        const ageMins = Math.max(0, (now - new Date(t.detected_at).getTime()) / 60000);
        const bucket = TIME_BUCKETS.find(
            (b) => ageMins >= b.minMins && ageMins < b.maxMins
        );
        if (bucket) {
            bucketMap.get(bucket.key)!.push(t);
        }
    }

    return TIME_BUCKETS
        .map((b) => ({
            key: b.key,
            label: b.label,
            trends: [...(bucketMap.get(b.key) || [])].sort(
                (a, b) => b.virality_score - a.virality_score
            ),
        }))
        // .filter((g) => g.trends.length > 0);
}

export function TrendsTimelineBoard({
    trends,
    cityLabel,
    selectedTrendId,
    onSelectTrend,
}: TrendsTimelineBoardProps) {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [nowMs, setNowMs] = useState<number | null>(null);

    useEffect(() => {
        setNowMs(Date.now());
    }, [trends]);

    const groups = groupTrendsByWave(trends, nowMs);

    const scrollBy = (offset: number) => {
        scrollRef.current?.scrollBy({ left: offset, behavior: 'smooth' });
    };

    if (trends.length === 0) {
        return (
            <div className="bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-xl p-10 text-center text-sm text-[#475569] dark:text-[#94A3B8]">
                No active trends found for <span className="font-semibold">{cityLabel}</span> in the last 24 hours.
            </div>
        );
    }

    return (
        <section>
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-baseline gap-2">
                    <h2 className="text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        Hourly Trend Waves
                    </h2>
                    <span className="text-xs text-[#475569] dark:text-[#94A3B8]">
                        {cityLabel} · {groups.length} {groups.length === 1 ? 'Wave' : 'Waves'} Shown
                    </span>
                </div>

                <div className="flex items-center gap-1.5">
                    <button
                        onClick={() => scrollBy(-340)}
                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] hover:bg-[#F8FAFC] dark:hover:bg-[#334155]"
                        aria-label="Scroll left"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => scrollBy(340)}
                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] hover:bg-[#F8FAFC] dark:hover:bg-[#334155]"
                        aria-label="Scroll right"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div ref={scrollRef} className="flex items-start gap-4 overflow-x-auto pb-4">
                {groups.map((g, idx) => (
                    <WaveColumn
                        key={g.key}
                        title={g.label}
                        isLatest={idx === 0}
                        trends={g.trends}
                        selectedTrendId={selectedTrendId}
                        onSelectTrend={onSelectTrend}
                    />
                ))}
            </div>
        </section>
    );
}