'use client';

import { useEffect, useRef, useState } from 'react';
import {
    MapPin,
    ChevronDown,
    RefreshCw,
    Sun,
    Moon,
    Check,
} from 'lucide-react';

const CATEGORIES = [
    { id: 'ALL', label: 'All' },
    { id: 'Civic, Traffic & Weather', label: 'Civic & Weather' },
    { id: 'Sports & Cricket', label: 'Sports & Cricket' },
    { id: 'Bollywood, Regional Cinema & OTT', label: 'Bollywood & OTT' },
    { id: 'Music, Concerts & Radio City IPs', label: 'Music & Concerts' },
    { id: 'Relatable Memes & Daily Life', label: 'Memes & Daily Life' },
    { id: 'Festivals, Culture & Devotion', label: 'Festivals' },
    { id: 'Food, Street Culture & Dining', label: 'Food & Dining' },
    { id: 'Youth, Education & Career', label: 'Youth & Career' },
];

export interface StationItem {
    cityCode?: string;
    displayName?: string;
    city_code?: string;
    display_name?: string;
    state: string;
    region: string;
}

interface TopNavBarProps {
    regions: Record<string, StationItem[]>;
    selectedCity: string;
    onSelectCity: (city: string) => void;
    selectedCategory: string;
    onSelectCategory: (c: string) => void;
    darkMode: boolean;
    onToggleDarkMode: () => void;
    onRefresh: () => void;
    isRefreshing: boolean;
}

export function TopNavBar({
    regions,
    selectedCity,
    onSelectCity,
    selectedCategory,
    onSelectCategory,
    darkMode,
    onToggleDarkMode,
    onRefresh,
    isRefreshing,
}: TopNavBarProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    let selectedLabel =
        selectedCity === 'national' ? 'Pan-India (National)' : selectedCity;
    for (const [regionName, stations] of Object.entries(regions)) {
        const found = stations.find(
            (st) => (st.cityCode || st.city_code) === selectedCity
        );
        if (found) {
            selectedLabel = `${found.displayName || found.display_name} (${regionName} Zone)`;
            break;
        }
    }

    return (
        <header className="sticky top-0 z-30 bg-white dark:bg-[#1E293B] border-b border-[#E2E8F0] dark:border-[#334155]">
            {/* Row 1: Brand, Location Dropdown, Theme, Refresh */}
            <div className="max-w-[1600px] mx-auto px-4 h-16 flex items-center justify-between gap-3">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 font-bold text-base tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#E11D48] animate-pulse" />
                        <span>Radio City</span>
                        <span className="text-[#E11D48]">PULSE AI</span>
                    </div>

                    {/* Adjustable Location Dropdown */}
                    <div ref={dropdownRef} className="relative">
                        <button
                            type="button"
                            onClick={() => setMenuOpen((prev) => !prev)}
                            className="w-[190px] sm:w-[220px] flex items-center justify-between gap-2 px-3 py-1.5 text-sm font-medium rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-500/30 cursor-pointer"
                        >
                            <span className="flex items-center gap-2 min-w-0">
                                <MapPin className="w-4 h-4 text-[#E11D48] shrink-0" />
                                <span className="truncate">{selectedLabel}</span>
                            </span>
                            <ChevronDown
                                className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${menuOpen ? 'rotate-180' : ''
                                    }`}
                            />
                        </button>

                        {menuOpen && (
                            <div className="absolute left-0 mt-1.5 w-[240px] max-h-[300px] overflow-y-auto rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] shadow-lg py-1.5 z-50">
                                <button
                                    type="button"
                                    onClick={() => {
                                        onSelectCity('national');
                                        setMenuOpen(false);
                                    }}
                                    className={`w-full px-3 py-2 text-left text-xs font-medium flex items-center justify-between hover:bg-[#F8FAFC] dark:hover:bg-[#334155] ${selectedCity === 'national'
                                            ? 'text-[#E11D48] font-semibold bg-rose-50/50 dark:bg-rose-950/30'
                                            : 'text-[#0F172A] dark:text-[#F8FAFC]'
                                        }`}
                                >
                                    <span>Pan-India (National)</span>
                                    {selectedCity === 'national' && (
                                        <Check className="w-3.5 h-3.5 text-[#E11D48] shrink-0" />
                                    )}
                                </button>

                                {Object.entries(regions).map(([regionName, stations]) => (
                                    <div key={regionName} className="mt-1">
                                        <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-[#F8FAFC] dark:bg-[#0F172A]">
                                            {regionName} Zone
                                        </div>
                                        {stations.map((st, idx) => {
                                            const code = st.cityCode || st.city_code || `station-${idx}`;
                                            const name = st.displayName || st.display_name || code;
                                            const isSelected = selectedCity === code;
                                            return (
                                                <button
                                                    key={`${regionName}-${code}-${idx}`}
                                                    type="button"
                                                    onClick={() => {
                                                        onSelectCity(code);
                                                        setMenuOpen(false);
                                                    }}
                                                    className={`w-full px-3 py-1.5 text-left text-xs flex items-center justify-between hover:bg-[#F8FAFC] dark:hover:bg-[#334155] ${isSelected
                                                            ? 'text-[#E11D48] font-semibold bg-rose-50/50 dark:bg-rose-950/30'
                                                            : 'text-[#0F172A] dark:text-[#F8FAFC]'
                                                        }`}
                                                >
                                                    <span className="truncate">{name}</span>
                                                    {isSelected && (
                                                        <Check className="w-3.5 h-3.5 text-[#E11D48] shrink-0" />
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={onToggleDarkMode}
                        title="Toggle Dark Mode"
                        className="p-2 rounded-lg border border-[#E2E8F0] dark:border-[#334155] hover:bg-[#F1F5F9] dark:hover:bg-[#334155]"
                    >
                        {darkMode ? (
                            <Sun className="w-4 h-4 text-amber-400" />
                        ) : (
                            <Moon className="w-4 h-4 text-[#475569]" />
                        )}
                    </button>

                    <span className="hidden xl:inline text-xs text-[#475569] dark:text-[#94A3B8] font-mono">
                        Updated 4m ago
                    </span>

                    <button
                        onClick={onRefresh}
                        disabled={isRefreshing}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] hover:bg-[#F8FAFC] dark:hover:bg-[#334155] text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC] disabled:opacity-50"
                    >
                        <RefreshCw
                            className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-[#E11D48]' : ''
                                }`}
                        />
                        <span>{isRefreshing ? 'Syncing...' : 'Refresh'}</span>
                    </button>
                </div>
            </div>

            {/* Row 2: Category Pills */}
            <div className="max-w-[1600px] mx-auto px-4 border-t border-[#E2E8F0] dark:border-[#334155] flex items-center py-1.5">
                <div className="flex items-center gap-1.5 overflow-x-auto py-1">
                    {CATEGORIES.map((cat) => {
                        const active = selectedCategory === cat.id;
                        return (
                            <button
                                key={cat.id}
                                onClick={() => onSelectCategory(cat.id)}
                                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${active
                                        ? 'bg-[#E11D48] text-white shadow-sm'
                                        : 'bg-[#F1F5F9] dark:bg-[#334155] text-[#475569] dark:text-[#94A3B8] hover:bg-slate-200 dark:hover:bg-slate-600'
                                    }`}
                            >
                                {cat.label}
                            </button>
                        );
                    })}
                </div>
            </div>
        </header>
    );
}