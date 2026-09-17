import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import { useTheme } from '../context/ThemeContext';
import { useAnalytics } from '../context/AnalyticsContext';
import KubikLogoIcon from '../components/KubikLogoIcon';

const AnalyticsDashboard = () => {
    const { isDarkMode } = useTheme();
    const { isExcludedAdmin, toggleAdminExclusion } = useAnalytics();
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState('');
    const [interestFilter, setInterestFilter] = useState('');
    const [timeRange, setTimeRange] = useState('all'); // 'all' | 'today' | 'yesterday' | 'week' | 'month' | 'custom'
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [selectedSession, setSelectedSession] = useState(null);
    const [isClearing, setIsClearing] = useState(false);
    const [autoRefresh, setAutoRefresh] = useState(true);
    const [activeTab, setActiveTab] = useState('all'); // 'all' | 'recruiters' | 'high_intent'

    const backendUrl = import.meta.env.VITE_BASE_URL || 'http://localhost:4000';

    const fetchAnalytics = async () => {
        setLoading(true);
        try {
            const queryParams = new URLSearchParams();
            if (search) queryParams.append('search', search);
            if (interestFilter) queryParams.append('interest', interestFilter);
            if (timeRange) queryParams.append('timeRange', timeRange);
            if (startDate) queryParams.append('startDate', startDate);
            if (endDate) queryParams.append('endDate', endDate);

            const res = await fetch(`${backendUrl}/analytics/dashboard?${queryParams.toString()}`);
            const data = await res.json();
            if (data.success) {
                setAnalytics(data);
                setError(null);
            } else {
                setError(data.message || 'Failed to fetch analytics');
            }
        } catch (err) {
            setError('Error connecting to analytics backend.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAnalytics();
    }, [interestFilter, timeRange, startDate, endDate]);

    // Auto refresh interval
    useEffect(() => {
        if (!autoRefresh) return;
        const interval = setInterval(fetchAnalytics, 8000);
        return () => clearInterval(interval);
    }, [autoRefresh, interestFilter, search, timeRange, startDate, endDate]);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        fetchAnalytics();
    };

    const handleClearData = async () => {
        if (!window.confirm("Are you sure you want to clear all analytics tracking data?")) return;
        setIsClearing(true);
        try {
            const res = await fetch(`${backendUrl}/analytics/clear`, { method: 'DELETE' });
            const data = await res.json();
            if (data.success) {
                alert("Analytics logs cleared successfully!");
                fetchAnalytics();
            }
        } catch (err) {
            alert("Failed to clear data.");
        } finally {
            setIsClearing(false);
        }
    };

    // CSV Export Feature
    const exportToCSV = () => {
        if (!analytics?.sessions || analytics.sessions.length === 0) {
            alert("No data available to export.");
            return;
        }

        const headers = ["Session ID", "IP Address", "City", "Country", "ISP", "Browser", "OS", "Resolution", "Connection", "User Type", "Pages Count", "Time Spent (Sec)", "Max Scroll %", "Interest Score", "Last Active"];
        const rows = analytics.sessions.map(s => [
            s.sessionId,
            s.ipAddress,
            `"${s.geo?.city || ''}"`,
            `"${s.geo?.country || ''}"`,
            `"${s.geo?.isp || ''}"`,
            s.device?.browser || '',
            s.device?.os || '',
            s.device?.screenResolution || '',
            s.device?.connectionType || '',
            s.userType || 'anonymous',
            s.pageViews?.length || 0,
            s.totalTimeSpent || 0,
            s.maxScrollDepth || 0,
            s.interestScore || 'Browsing',
            s.lastActive ? new Date(s.lastActive).toISOString() : ''
        ]);

        const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `kubik_analytics_report_${timeRange}_${Date.now()}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const formatDuration = (seconds = 0) => {
        if (seconds < 60) return `${seconds}s`;
        const mins = Math.floor(seconds / 60);
        const remSecs = seconds % 60;
        return `${mins}m ${remSecs}s`;
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return 'N/A';
        const date = new Date(dateStr);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) +
            ' (' + date.toLocaleDateString([], { month: 'short', day: 'numeric' }) + ')';
    };

    const getInterestBadge = (score) => {
        switch (score) {
            case 'High Interest':
                return (
                    <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-500 border border-amber-500/30 shadow-xs">
                        <span>🔥</span>
                        <span>High Intent</span>
                    </span>
                );
            case 'Moderate':
                return (
                    <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/15 text-blue-400 border border-blue-500/30">
                        <span>⭐</span>
                        <span>Engaged</span>
                    </span>
                );
            default:
                return (
                    <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium bg-zinc-500/15 text-zinc-400 border border-zinc-500/20">
                        <span>👀</span>
                        <span>Browsing</span>
                    </span>
                );
        }
    };

    // Filtered Sessions depending on Active Tab
    const displayedSessions = (analytics?.sessions || []).filter(s => {
        if (activeTab === 'recruiters') return s.userType === 'recruiter';
        if (activeTab === 'high_intent') return s.interestScore === 'High Interest';
        return true;
    });

    return (
        <div className={`min-h-screen font-sans transition-colors duration-300 ${
            isDarkMode ? 'bg-[#090A0C] text-white' : 'bg-slate-50 text-slate-900'
        }`}>
            {/* Standard Kubik Header */}
            <Header activePage="admin" />

            <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                {/* Admin Title & Live Controls */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-200/50 dark:border-zinc-800/80">
                    <div>
                        <div className="flex items-center space-x-3">
                            <div className="p-2.5 rounded-2xl bg-amber-400 text-black font-extrabold shadow-md shadow-amber-400/20">
                                <KubikLogoIcon size={26} />
                            </div>
                            <div>
                                <div className="flex items-center space-x-2">
                                    <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
                                        Kubik Admin Intelligence
                                    </h1>
                                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-amber-500/15 text-amber-500 border border-amber-500/30">
                                        PRO ANALYTICS
                                    </span>
                                </div>
                                <p className={`text-xs sm:text-sm mt-0.5 ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
                                    Real-time recruiter intent radar, date-range analytics & behavioral timelines.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Toolbar Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3">
                        {/* Admin Self-Exclusion Toggle */}
                        <button
                            onClick={toggleAdminExclusion}
                            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all border flex items-center space-x-2 cursor-pointer ${
                                isExcludedAdmin
                                    ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/40 shadow-xs'
                                    : (isDarkMode ? 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white' : 'bg-white border-slate-300 text-slate-700')
                            }`}
                            title="Toggle ignoring your own device visits from tracking"
                        >
                            <i className={`ri-${isExcludedAdmin ? 'shield-check-fill text-emerald-400' : 'shield-line text-amber-500'} text-sm`}></i>
                            <span>{isExcludedAdmin ? '🛡️ Admin Excluded' : 'Exclude My Device'}</span>
                        </button>

                        <button
                            onClick={() => setAutoRefresh(!autoRefresh)}
                            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 border cursor-pointer ${
                                autoRefresh
                                    ? 'bg-amber-500/15 text-amber-500 border-amber-500/40 shadow-xs'
                                    : (isDarkMode ? 'bg-zinc-900 border-zinc-800 text-zinc-400' : 'bg-white border-slate-300 text-slate-700')
                            }`}
                        >
                            <span className={`w-2 h-2 rounded-full ${autoRefresh ? 'bg-amber-500 animate-pulse' : 'bg-zinc-400'}`}></span>
                            <span>{autoRefresh ? 'Live Sync On (8s)' : 'Sync Paused'}</span>
                        </button>

                        <button
                            onClick={exportToCSV}
                            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all border flex items-center space-x-1.5 cursor-pointer ${
                                isDarkMode
                                    ? 'bg-zinc-900 hover:bg-zinc-800 text-white border-zinc-700'
                                    : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300 shadow-xs'
                            }`}
                        >
                            <i className="ri-download-2-line text-amber-500 text-sm"></i>
                            <span>Export CSV</span>
                        </button>

                        <button
                            onClick={handleClearData}
                            disabled={isClearing}
                            className="px-4 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/30 rounded-xl text-xs font-bold transition-all cursor-pointer"
                        >
                            <i className="ri-delete-bin-line mr-1"></i> Clear Logs
                        </button>
                    </div>
                </div>

                {/* 📅 Date & Time Range Filter Selector Bar */}
                <div className={`p-4 rounded-2xl border transition-all ${
                    isDarkMode ? 'bg-[#000000]/60 border-zinc-800/80' : 'bg-white border-slate-200/80 shadow-xs'
                }`}>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                        <div className="flex items-center space-x-2">
                            <i className="ri-calendar-event-line text-amber-500 text-lg"></i>
                            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-500">
                                Date Period Filter:
                            </span>
                        </div>

                        {/* Date Preset Pills */}
                        <div className="flex flex-wrap items-center gap-2">
                            {[
                                { id: 'all', label: 'All Time' },
                                { id: 'today', label: '⚡ Today' },
                                { id: 'yesterday', label: '📅 Yesterday' },
                                { id: 'week', label: '📆 Last 7 Days' },
                                { id: 'month', label: '📊 Last 30 Days' },
                                { id: 'custom', label: '⚙️ Custom Range' }
                            ].map(btn => (
                                <button
                                    key={btn.id}
                                    onClick={() => setTimeRange(btn.id)}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                        timeRange === btn.id
                                            ? 'bg-amber-400 text-black font-extrabold shadow-sm'
                                            : (isDarkMode ? 'bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800' : 'bg-slate-100 text-slate-600 hover:bg-slate-200')
                                    }`}
                                >
                                    {btn.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Custom Date Pickers */}
                    {timeRange === 'custom' && (
                        <div className="mt-4 pt-3 border-t border-zinc-800/60 flex flex-wrap items-center gap-4">
                            <div className="flex items-center space-x-2">
                                <label className={`text-xs font-bold ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>Start Date:</label>
                                <input
                                    type="date"
                                    value={startDate}
                                    onChange={(e) => setStartDate(e.target.value)}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                                        isDarkMode ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-slate-300 text-slate-800'
                                    }`}
                                />
                            </div>
                            <div className="flex items-center space-x-2">
                                <label className={`text-xs font-bold ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>End Date:</label>
                                <input
                                    type="date"
                                    value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                                        isDarkMode ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-slate-300 text-slate-800'
                                    }`}
                                />
                            </div>
                            <button
                                onClick={fetchAnalytics}
                                className="px-4 py-1.5 bg-amber-500 hover:bg-amber-400 text-black rounded-xl text-xs font-black transition-all cursor-pointer"
                            >
                                Apply Date Range
                            </button>
                        </div>
                    )}
                </div>

                {/* Top Metrics Banner */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {/* Total Visitors */}
                    <div className={`p-6 rounded-3xl border transition-all duration-300 ${
                        isDarkMode
                            ? 'bg-[#000000]/60 border-zinc-800/80 hover:border-amber-500/40 shadow-xl'
                            : 'bg-white border-slate-200/80 shadow-xs hover:shadow-md'
                    }`}>
                        <div className="flex items-center justify-between">
                            <span className={`text-xs font-extrabold uppercase tracking-wider ${isDarkMode ? 'text-zinc-400' : 'text-slate-500'}`}>
                                Total Visitors ({timeRange})
                            </span>
                            <div className="w-9 h-9 rounded-2xl bg-amber-500/15 flex items-center justify-center text-amber-500">
                                <i className="ri-group-line text-lg"></i>
                            </div>
                        </div>
                        <div className="text-3xl font-black mt-3">
                            {analytics?.overview?.totalVisitors ?? 0}
                        </div>
                        <div className={`text-xs mt-2 flex items-center space-x-1 ${isDarkMode ? 'text-zinc-500' : 'text-slate-400'}`}>
                            <span>Tracking sessions for {timeRange}</span>
                        </div>
                    </div>

                    {/* Active Live Visitors */}
                    <div className={`p-6 rounded-3xl border transition-all duration-300 ${
                        isDarkMode
                            ? 'bg-[#000000]/60 border-zinc-800/80 hover:border-amber-500/40 shadow-xl'
                            : 'bg-white border-slate-200/80 shadow-xs hover:shadow-md'
                    }`}>
                        <div className="flex items-center justify-between">
                            <span className={`text-xs font-extrabold uppercase tracking-wider ${isDarkMode ? 'text-zinc-400' : 'text-slate-500'}`}>
                                Active Now
                            </span>
                            <span className="relative flex h-3 w-3">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                            </span>
                        </div>
                        <div className="text-3xl font-black mt-3 text-amber-500">
                            {analytics?.overview?.activeLiveVisitors ?? 0}
                        </div>
                        <div className={`text-xs mt-2 ${isDarkMode ? 'text-zinc-500' : 'text-slate-400'}`}>
                            Active within last 15 mins
                        </div>
                    </div>

                    {/* Avg Time Spent */}
                    <div className={`p-6 rounded-3xl border transition-all duration-300 ${
                        isDarkMode
                            ? 'bg-[#000000]/60 border-zinc-800/80 hover:border-amber-500/40 shadow-xl'
                            : 'bg-white border-slate-200/80 shadow-xs hover:shadow-md'
                    }`}>
                        <div className="flex items-center justify-between">
                            <span className={`text-xs font-extrabold uppercase tracking-wider ${isDarkMode ? 'text-zinc-400' : 'text-slate-500'}`}>
                                Avg Stay Duration
                            </span>
                            <div className="w-9 h-9 rounded-2xl bg-indigo-500/15 flex items-center justify-center text-indigo-400">
                                <i className="ri-time-line text-lg"></i>
                            </div>
                        </div>
                        <div className="text-3xl font-black mt-3 text-indigo-400">
                            {formatDuration(analytics?.overview?.avgTimeSpentSeconds ?? 0)}
                        </div>
                        <div className={`text-xs mt-2 ${isDarkMode ? 'text-zinc-500' : 'text-slate-400'}`}>
                            Active time per visitor session
                        </div>
                    </div>

                    {/* High Intent Recruiters */}
                    <div className={`p-6 rounded-3xl border transition-all duration-300 ${
                        isDarkMode
                            ? 'bg-[#000000]/60 border-zinc-800/80 hover:border-amber-500/40 shadow-xl'
                            : 'bg-white border-slate-200/80 shadow-xs hover:shadow-md'
                    }`}>
                        <div className="flex items-center justify-between">
                            <span className={`text-xs font-extrabold uppercase tracking-wider ${isDarkMode ? 'text-zinc-400' : 'text-slate-500'}`}>
                                High Intent Recruiters
                            </span>
                            <div className="w-9 h-9 rounded-2xl bg-amber-500/20 flex items-center justify-center text-amber-500">
                                <i className="ri-fire-fill text-lg"></i>
                            </div>
                        </div>
                        <div className="text-3xl font-black mt-3 text-amber-500">
                            {analytics?.overview?.interestBreakdown?.['High Interest'] ?? 0}
                        </div>
                        <div className={`text-xs mt-2 ${isDarkMode ? 'text-zinc-500' : 'text-slate-400'}`}>
                            Explored high-value pages & architecture
                        </div>
                    </div>
                </div>

                {/* Performance Analytics & Device Funnel */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Top Visited Routes */}
                    <div className={`lg:col-span-2 p-6 sm:p-7 rounded-3xl border transition-all ${
                        isDarkMode ? 'bg-[#000000]/60 border-zinc-800/80' : 'bg-white border-slate-200/80 shadow-sm'
                    }`}>
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h2 className="text-lg font-black tracking-tight flex items-center space-x-2">
                                    <i className="ri-bar-chart-fill text-amber-500"></i>
                                    <span>Most Popular Routes ({timeRange})</span>
                                </h2>
                                <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-zinc-400' : 'text-slate-500'}`}>
                                    Pageview traffic distribution across application pages
                                </p>
                            </div>
                            <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-500/15 text-amber-500 border border-amber-500/30">
                                Total: {analytics?.overview?.totalPageViews ?? 0} views
                            </span>
                        </div>

                        <div className="space-y-4">
                            {analytics?.overview?.topRoutes?.map((rt, idx) => {
                                const maxCount = analytics.overview.topRoutes[0]?.count || 1;
                                const pct = Math.round((rt.count / maxCount) * 100);
                                return (
                                    <div key={idx} className="space-y-1.5">
                                        <div className="flex justify-between text-xs font-bold font-mono">
                                            <span className={isDarkMode ? 'text-zinc-200' : 'text-slate-800'}>{rt._id}</span>
                                            <span className="text-amber-500">{rt.count} visits ({pct}%)</span>
                                        </div>
                                        <div className={`w-full rounded-full h-2.5 overflow-hidden ${isDarkMode ? 'bg-zinc-900' : 'bg-slate-100'}`}>
                                            <div
                                                className="bg-gradient-to-r from-amber-500 to-amber-400 h-2.5 rounded-full transition-all duration-700 shadow-sm shadow-amber-500/30"
                                                style={{ width: `${pct}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                );
                            })}
                            {(!analytics?.overview?.topRoutes || analytics.overview.topRoutes.length === 0) && (
                                <p className={`text-center py-6 text-sm ${isDarkMode ? 'text-zinc-500' : 'text-slate-400'}`}>
                                    No pageview traffic logged for this period.
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Device & Engagement Matrix */}
                    <div className={`p-6 sm:p-7 rounded-3xl border transition-all ${
                        isDarkMode ? 'bg-[#000000]/60 border-zinc-800/80' : 'bg-white border-slate-200/80 shadow-sm'
                    }`}>
                        <h2 className="text-lg font-black tracking-tight mb-4 flex items-center space-x-2">
                            <i className="ri-pie-chart-2-fill text-amber-500"></i>
                            <span>Engagement Classification</span>
                        </h2>

                        <div className="space-y-4">
                            <div className={`p-4 rounded-2xl border transition-all ${
                                isDarkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-slate-50 border-slate-200'
                            }`}>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <span className="text-2xl">🔥</span>
                                        <div>
                                            <div className="text-sm font-extrabold text-amber-500">High Intent</div>
                                            <div className={`text-xs ${isDarkMode ? 'text-zinc-400' : 'text-slate-500'}`}>Architect & code viewers</div>
                                        </div>
                                    </div>
                                    <span className="text-xl font-black">{analytics?.overview?.interestBreakdown?.['High Interest'] ?? 0}</span>
                                </div>
                            </div>

                            <div className={`p-4 rounded-2xl border transition-all ${
                                isDarkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-slate-50 border-slate-200'
                            }`}>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <span className="text-2xl">⭐</span>
                                        <div>
                                            <div className="text-sm font-extrabold text-blue-400">Engaged</div>
                                            <div className={`text-xs ${isDarkMode ? 'text-zinc-400' : 'text-slate-500'}`}>Multiple page navigations</div>
                                        </div>
                                    </div>
                                    <span className="text-xl font-black">{analytics?.overview?.interestBreakdown?.['Moderate'] ?? 0}</span>
                                </div>
                            </div>

                            <div className={`p-4 rounded-2xl border transition-all ${
                                isDarkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-slate-50 border-slate-200'
                            }`}>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <span className="text-2xl">👀</span>
                                        <div>
                                            <div className={`text-sm font-extrabold ${isDarkMode ? 'text-zinc-300' : 'text-slate-700'}`}>Browsing</div>
                                            <div className={`text-xs ${isDarkMode ? 'text-zinc-400' : 'text-slate-500'}`}>Landing or single page view</div>
                                        </div>
                                    </div>
                                    <span className="text-xl font-black">{analytics?.overview?.interestBreakdown?.['Browsing'] ?? 0}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filter Tabs & Visitor Logs Table */}
                <div className={`p-6 sm:p-7 rounded-3xl border transition-all ${
                    isDarkMode ? 'bg-[#000000]/60 border-zinc-800/80' : 'bg-white border-slate-200/80 shadow-md'
                }`}>
                    {/* Header Controls */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                        <div>
                            <h2 className="text-xl font-black tracking-tight flex items-center space-x-2">
                                <i className="ri-radar-line text-amber-500"></i>
                                <span>Visitor & Recruiter Session Feed</span>
                            </h2>
                            <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-zinc-400' : 'text-slate-500'}`}>
                                Live session logs, client IP, location resolution & journey timeline
                            </p>
                        </div>

                        {/* Navigation Tabs */}
                        <div className="flex items-center space-x-2">
                            <button
                                onClick={() => setActiveTab('all')}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                    activeTab === 'all'
                                        ? 'bg-amber-400 text-black font-extrabold shadow-sm'
                                        : (isDarkMode ? 'bg-zinc-900 text-zinc-400 hover:text-white' : 'bg-slate-100 text-slate-600')
                                }`}
                            >
                                All Sessions
                            </button>
                            <button
                                onClick={() => setActiveTab('recruiters')}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                    activeTab === 'recruiters'
                                        ? 'bg-amber-400 text-black font-extrabold shadow-sm'
                                        : (isDarkMode ? 'bg-zinc-900 text-zinc-400 hover:text-white' : 'bg-slate-100 text-slate-600')
                                }`}
                            >
                                👔 Recruiters Only
                            </button>
                            <button
                                onClick={() => setActiveTab('high_intent')}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                    activeTab === 'high_intent'
                                        ? 'bg-amber-400 text-black font-extrabold shadow-sm'
                                        : (isDarkMode ? 'bg-zinc-900 text-zinc-400 hover:text-white' : 'bg-slate-100 text-slate-600')
                                }`}
                            >
                                🔥 High Intent
                            </button>
                        </div>
                    </div>

                    {/* Search & Filter Bar */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
                        <form onSubmit={handleSearchSubmit} className="w-full sm:w-80 relative">
                            <input
                                type="text"
                                placeholder="Search IP, City, OS, Route..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className={`w-full pl-9 pr-4 py-2 rounded-xl text-xs font-semibold focus:outline-none transition-all border ${
                                    isDarkMode
                                        ? 'bg-zinc-900/80 border-zinc-800 text-white placeholder-zinc-500 focus:border-amber-500'
                                        : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-amber-500'
                                }`}
                            />
                            <i className="ri-search-line absolute left-3 top-2.5 text-zinc-400 text-sm"></i>
                        </form>

                        <select
                            value={interestFilter}
                            onChange={(e) => setInterestFilter(e.target.value)}
                            className={`px-3.5 py-2 rounded-xl text-xs font-semibold focus:outline-none border cursor-pointer ${
                                isDarkMode
                                    ? 'bg-zinc-900 border-zinc-800 text-white'
                                    : 'bg-slate-50 border-slate-200 text-slate-800'
                            }`}
                        >
                            <option value="">All Interest Scores</option>
                            <option value="High Interest">🔥 High Intent</option>
                            <option value="Moderate">⭐ Engaged</option>
                            <option value="Browsing">👀 Browsing</option>
                        </select>
                    </div>

                    {/* Sessions Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                            <thead className={`uppercase text-[11px] font-extrabold tracking-wider border-b ${
                                isDarkMode ? 'bg-zinc-900/80 border-zinc-800 text-zinc-400' : 'bg-slate-100 border-slate-200 text-slate-600'
                            }`}>
                                <tr>
                                    <th className="p-3.5 rounded-tl-xl">Visitor / IP</th>
                                    <th className="p-3.5">Location & ISP</th>
                                    <th className="p-3.5">Device & Display</th>
                                    <th className="p-3.5">Pageviews</th>
                                    <th className="p-3.5">Stay Time</th>
                                    <th className="p-3.5">Scroll Depth</th>
                                    <th className="p-3.5">Intent Score</th>
                                    <th className="p-3.5">Last Active</th>
                                    <th className="p-3.5 text-right rounded-tr-xl">Timeline</th>
                                </tr>
                            </thead>
                            <tbody className={`divide-y ${isDarkMode ? 'divide-zinc-800/60' : 'divide-slate-200/80'}`}>
                                {loading && (
                                    <tr>
                                        <td colSpan="9" className="p-8 text-center text-zinc-400 font-semibold">
                                            Loading live analytics radar...
                                        </td>
                                    </tr>
                                )}
                                {!loading && displayedSessions.length === 0 && (
                                    <tr>
                                        <td colSpan="9" className="p-8 text-center text-zinc-500">
                                            No visitor sessions found for selected date/filter period.
                                        </td>
                                    </tr>
                                )}
                                {!loading && displayedSessions.map((sess) => (
                                    <tr key={sess._id} className={`transition-colors ${
                                        isDarkMode ? 'hover:bg-zinc-900/40' : 'hover:bg-amber-500/5'
                                    }`}>
                                        {/* IP */}
                                        <td className="p-3.5">
                                            <div className="font-mono font-bold text-amber-500">
                                                {sess.ipAddress}
                                            </div>
                                            <div className={`text-[10px] mt-0.5 flex items-center space-x-1 ${isDarkMode ? 'text-zinc-400' : 'text-slate-500'}`}>
                                                <span>Visits: <strong>{sess.visitCount || 1}</strong></span>
                                                {sess.userType === 'recruiter' && (
                                                    <span className="px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-400 font-extrabold text-[9px]">RECRUITER</span>
                                                )}
                                            </div>
                                        </td>

                                        {/* Location */}
                                        <td className="p-3.5">
                                            <div className="font-semibold">
                                                {sess.geo?.city || 'Unknown'}, {sess.geo?.country || ''}
                                            </div>
                                            <div className={`text-[10px] truncate max-w-[130px] ${isDarkMode ? 'text-zinc-500' : 'text-slate-400'}`}>
                                                {sess.geo?.isp || 'ISP N/A'}
                                            </div>
                                        </td>

                                        {/* Device & Display */}
                                        <td className="p-3.5">
                                            <div className="font-medium">
                                                {sess.device?.browser} ({sess.device?.os})
                                            </div>
                                            <div className={`text-[10px] ${isDarkMode ? 'text-zinc-500' : 'text-slate-400'}`}>
                                                {sess.device?.screenResolution || sess.device?.deviceType} {sess.device?.connectionType ? `• ${sess.device.connectionType}` : ''}
                                            </div>
                                        </td>

                                        {/* Pages */}
                                        <td className="p-3.5">
                                            <div className="font-bold text-indigo-400">
                                                {sess.pageViews?.length || 0} pages
                                            </div>
                                            <div className={`text-[10px] font-mono truncate max-w-[110px] ${isDarkMode ? 'text-zinc-500' : 'text-slate-400'}`} title={sess.entryRoute}>
                                                In: {sess.entryRoute}
                                            </div>
                                        </td>

                                        {/* Stay Time */}
                                        <td className="p-3.5 font-extrabold text-amber-500">
                                            {formatDuration(sess.totalTimeSpent || 0)}
                                        </td>

                                        {/* Max Scroll Depth */}
                                        <td className="p-3.5 font-mono text-xs font-bold text-slate-400">
                                            {sess.maxScrollDepth ? `${sess.maxScrollDepth}%` : '0%'}
                                        </td>

                                        {/* Score */}
                                        <td className="p-3.5">
                                            {getInterestBadge(sess.interestScore)}
                                        </td>

                                        {/* Last Active */}
                                        <td className={`p-3.5 text-[11px] ${isDarkMode ? 'text-zinc-400' : 'text-slate-500'}`}>
                                            {formatDate(sess.lastActive)}
                                        </td>

                                        {/* Action */}
                                        <td className="p-3.5 text-right">
                                            <button
                                                onClick={() => setSelectedSession(sess)}
                                                className="px-3 py-1.5 bg-amber-400 hover:bg-amber-300 text-black rounded-xl text-xs font-black transition-all shadow-xs btn-interactive cursor-pointer"
                                            >
                                                Journey 🔍
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>

            {/* Journey Modal */}
            {selectedSession && (
                <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
                    <div className={`w-full max-w-2xl max-h-[85vh] rounded-3xl border flex flex-col shadow-2xl overflow-hidden transition-all ${
                        isDarkMode ? 'bg-[#090A0C] border-zinc-800 text-white' : 'bg-white border-slate-200 text-slate-900'
                    }`}>
                        {/* Header */}
                        <div className={`p-5 border-b flex justify-between items-center ${
                            isDarkMode ? 'bg-zinc-950/80 border-zinc-800' : 'bg-slate-50 border-slate-200'
                        }`}>
                            <div>
                                <h3 className="text-lg font-black tracking-tight flex items-center space-x-2">
                                    <i className="ri-compass-3-line text-amber-500"></i>
                                    <span>Journey Stream:</span>
                                    <span className="font-mono text-amber-500">{selectedSession.ipAddress}</span>
                                </h3>
                                <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-zinc-400' : 'text-slate-500'}`}>
                                    {selectedSession.geo?.city}, {selectedSession.geo?.country} • {selectedSession.device?.browser} ({selectedSession.device?.os}) • {selectedSession.device?.screenResolution || 'N/A'}
                                </p>
                            </div>
                            <button
                                onClick={() => setSelectedSession(null)}
                                className="p-2 rounded-xl bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white text-lg font-bold transition cursor-pointer"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-6 overflow-y-auto space-y-6 flex-1">
                            {/* Key Stats */}
                            <div className={`grid grid-cols-4 gap-2.5 p-4 rounded-2xl border text-center ${
                                isDarkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-slate-50 border-slate-200'
                            }`}>
                                <div>
                                    <div className={`text-[11px] font-bold ${isDarkMode ? 'text-zinc-400' : 'text-slate-500'}`}>Total Time</div>
                                    <div className="text-base font-black text-amber-500 mt-0.5">
                                        {formatDuration(selectedSession.totalTimeSpent || 0)}
                                    </div>
                                </div>
                                <div>
                                    <div className={`text-[11px] font-bold ${isDarkMode ? 'text-zinc-400' : 'text-slate-500'}`}>Page Views</div>
                                    <div className="text-base font-black text-indigo-400 mt-0.5">
                                        {selectedSession.pageViews?.length || 0}
                                    </div>
                                </div>
                                <div>
                                    <div className={`text-[11px] font-bold ${isDarkMode ? 'text-zinc-400' : 'text-slate-500'}`}>Max Scroll</div>
                                    <div className="text-base font-black text-emerald-400 mt-0.5">
                                        {selectedSession.maxScrollDepth ? `${selectedSession.maxScrollDepth}%` : '0%'}
                                    </div>
                                </div>
                                <div>
                                    <div className={`text-[11px] font-bold ${isDarkMode ? 'text-zinc-400' : 'text-slate-500'}`}>Intent Level</div>
                                    <div className="mt-1">
                                        {getInterestBadge(selectedSession.interestScore)}
                                    </div>
                                </div>
                            </div>

                            {/* Page Navigation Stream */}
                            <div>
                                <h4 className={`text-xs font-extrabold uppercase tracking-wider mb-3 ${
                                    isDarkMode ? 'text-zinc-400' : 'text-slate-500'
                                }`}>
                                    Page Navigation History & Scroll Depth
                                </h4>
                                <div className="relative border-l-2 border-amber-500/40 ml-3 space-y-4 pl-5">
                                    {selectedSession.pageViews?.map((pv, index) => (
                                        <div key={index} className="relative group">
                                            <div className="absolute -left-[27px] top-1 w-3 h-3 rounded-full bg-amber-500 border-2 border-slate-900"></div>
                                            <div className={`p-3.5 rounded-2xl border ${
                                                isDarkMode ? 'bg-zinc-900/60 border-zinc-800' : 'bg-slate-50 border-slate-200'
                                            }`}>
                                                <div className="flex justify-between items-center font-mono text-xs">
                                                    <span className="font-extrabold text-amber-500">{pv.route}</span>
                                                    <span className={`text-[11px] ${isDarkMode ? 'text-zinc-500' : 'text-slate-400'}`}>{formatDate(pv.timestamp)}</span>
                                                </div>
                                                <div className="flex items-center justify-between mt-1 text-[11px]">
                                                    {pv.durationSeconds > 0 && (
                                                        <span className={isDarkMode ? 'text-zinc-400' : 'text-slate-600'}>
                                                            Stay duration: <strong className="text-amber-400">{formatDuration(pv.durationSeconds)}</strong>
                                                        </span>
                                                    )}
                                                    {pv.scrollDepth > 0 && (
                                                        <span className="text-emerald-400 font-bold">
                                                            📜 Scroll depth: {pv.scrollDepth}%
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Interaction Events */}
                            {selectedSession.events?.length > 0 && (
                                <div>
                                    <h4 className={`text-xs font-extrabold uppercase tracking-wider mb-3 ${
                                        isDarkMode ? 'text-zinc-400' : 'text-slate-500'
                                    }`}>
                                        Interactive Events Triggered
                                    </h4>
                                    <div className="space-y-2">
                                        {selectedSession.events.map((ev, idx) => (
                                            <div key={idx} className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex justify-between items-center text-xs">
                                                <div>
                                                    <span className="font-bold text-amber-500">⚡ {ev.eventName}</span>
                                                    {Object.keys(ev.payload || {}).length > 0 && (
                                                        <pre className={`text-[10px] mt-1 p-2 rounded-xl overflow-x-auto ${
                                                            isDarkMode ? 'bg-zinc-950 text-zinc-300' : 'bg-white text-slate-800'
                                                        }`}>
                                                            {JSON.stringify(ev.payload, null, 2)}
                                                        </pre>
                                                    )}
                                                </div>
                                                <span className={`text-[10px] ${isDarkMode ? 'text-zinc-400' : 'text-slate-500'}`}>{formatDate(ev.timestamp)}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AnalyticsDashboard;
