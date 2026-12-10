'use client';

export interface TimelineTrendItem {
    id: string;
    event_id?: string | null;
    wave_id?: string | null;
    title: string;
    summary: string;
    scope: string;
    city_code: string | null;
    category: string;
    virality_score: number;
    marketability_score: number;
    brand_safety: string;
    why_it_matters: string;
    sources: string[];
    detected_at: string;
    time_elapsed: string;
}

interface TrendRowItemProps {
    rank: number;
    trend: TimelineTrendItem;
    isSelected: boolean;
    onClick: () => void;
}

const SCOPE_STYLES: Record<string, string> = {
    NATIONAL: 'bg-[#F7EDFF] text-[#5A00C6]',
    STATE: 'bg-[#EEF0FF] text-[#003EA8]',
    CITY: 'bg-[#D1FAE5] text-[#005137]',
};

export function TrendRowItem({
    rank,
    trend,
    isSelected,
    onClick,
}: TrendRowItemProps) {
    const rankLabel = `#${String(rank).padStart(2, '0')}`;
    const isTop3 = rank <= 3;

    return (
        <button
            onClick={onClick}
            className={`w-full text-left px-3.5 py-3 border-b border-[#E2E8F0] dark:border-[#334155] last:border-b-0 transition-colors flex items-start gap-2.5 cursor-pointer ${isSelected
                    ? 'bg-[#FFEDEC] dark:bg-[#68001A]/40 ring-1 ring-inset ring-rose-300 dark:ring-rose-700'
                    : 'hover:bg-[#F8FAFC] dark:hover:bg-[#334155]/50'
                }`}
        >
            <span
                className={`font-mono text-xs font-semibold pt-0.5 shrink-0 ${isTop3 ? 'text-[#E11D48]' : 'text-[#475569] dark:text-[#94A3B8]'
                    }`}
            >
                {rankLabel}
            </span>

            <div className="flex-1 min-w-0">
                <div className="text-[13px] font-semibold text-[#0F172A] dark:text-[#F8FAFC] leading-snug line-clamp-2">
                    {trend.title}
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                        <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-bold tracking-wide shrink-0 ${SCOPE_STYLES[trend.scope] || SCOPE_STYLES.CITY
                                }`}
                        >
                            {trend.scope}
                        </span>
                        <span className="text-[11px] text-[#475569] dark:text-[#94A3B8] truncate">
                            {trend.category.split(',')[0]}
                        </span>
                    </div>

                    <span
                        className={`font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded border shrink-0 ${trend.virality_score >= 80
                                ? 'border-[#FED7AA] bg-[#FFEDE7] text-[#A73A00]'
                                : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#94A3B8]'
                            }`}
                    >
                        {trend.virality_score}
                    </span>
                </div>
            </div>
        </button>
    );
}