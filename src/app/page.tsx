'use client';

import { useState, useEffect } from 'react';
import { TopNavBar, StationItem } from '@/components/layout/TopNavBar';
import { HighlightsStrip, HighlightTrendItem } from '@/components/highlights/HighlightsStrip';
import { TrendsTimelineBoard } from '@/components/views/TrendsTimelineBoard';
import { TimelineTrendItem } from '@/components/views/TrendRowItem';

export default function HomePage() {
  const [regions, setRegions] = useState<Record<string, StationItem[]>>({});
  const [selectedCity, setSelectedCity] = useState('pune');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [darkMode, setDarkMode] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [trends, setTrends] = useState<TimelineTrendItem[]>([]);
  const [selectedTrend, setSelectedTrend] = useState<TimelineTrendItem | null>(null);

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.classList.toggle('dark', next);
  };
  // 2. Load Real Trends (with real detected_at from DB)
  const loadTrends = () => {
    const params = new URLSearchParams();
    if (selectedCity === 'national') {
      params.set('scope', 'NATIONAL');
    } else {
      params.set('city', selectedCity);
      params.set('scope', 'ALL');
    }
    params.set('window', '24h');
    params.set('limit', '50');
    if (selectedCategory !== 'ALL') {
      params.set('category', selectedCategory);
    }

    fetch(`/api/v1/trends?${params.toString()}`)
      .then((res) => res.json())
      .then((json) => {
        if (Array.isArray(json?.data)) {
          setTrends(json.data);
        } else {
          setTrends([]);
        }
      })
      .catch((err) => console.error('Failed to load trends:', err));
  };

  useEffect(() => {
    loadTrends();
  }, [selectedCity, selectedCategory]);

  useEffect(() => {
    fetch('/api/v1/stations')
      .then((res) => res.json())
      .then((json) => {
        if (json?.data?.regions) {
          setRegions(json.data.regions);
        }
      })
      .catch((err) => console.error('Failed to load stations:', err));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950">
      <TopNavBar
        regions={regions}
        selectedCity={selectedCity}
        onSelectCity={setSelectedCity}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
        onRefresh={() => {
          setIsRefreshing(true);
          setTimeout(() => setIsRefreshing(false), 600);
        }}
        isRefreshing={isRefreshing}
      />
      <main className="max-w-[1600px] mx-auto px-4 py-6">
        <HighlightsStrip trends={trends} onSelectTrend={(t) => setSelectedTrend(t as TimelineTrendItem)} />
        <TrendsTimelineBoard
          trends={trends}
          cityLabel={selectedCity === 'national' ? 'Pan-India' : selectedCity.charAt(0).toUpperCase() + selectedCity.slice(1)}
          selectedTrendId={selectedTrend?.id}
          onSelectTrend={setSelectedTrend}
        />
      </main>
    </div>
  );
}