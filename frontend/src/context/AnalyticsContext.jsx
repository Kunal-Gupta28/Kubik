import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

const AnalyticsContext = createContext();

function generateId() {
    return 'v_' + Math.random().toString(36).substring(2, 11) + '_' + Date.now();
}

export const AnalyticsProvider = ({ children }) => {
    const location = useLocation();
    const visitorIdRef = useRef(null);
    const sessionIdRef = useRef(null);
    const activeRouteRef = useRef(location.pathname);
    const routeStartTimeRef = useRef(Date.now());
    const maxScrollRef = useRef(0);

    const [isExcludedAdmin, setIsExcludedAdmin] = useState(() => {
        return localStorage.getItem('kubik_ignore_tracking') === 'true';
    });

    const backendUrl = import.meta.env.VITE_BASE_URL || 'http://localhost:4000';

    // 1. Initialize IDs
    useEffect(() => {
        let storedVisitorId = localStorage.getItem('kubik_visitor_id');
        if (!storedVisitorId) {
            storedVisitorId = generateId();
            localStorage.setItem('kubik_visitor_id', storedVisitorId);
        }
        visitorIdRef.current = storedVisitorId;

        let storedSessionId = sessionStorage.getItem('kubik_session_id');
        if (!storedSessionId) {
            storedSessionId = generateId();
            sessionStorage.setItem('kubik_session_id', storedSessionId);
        }
        sessionIdRef.current = storedSessionId;
    }, []);

    // Scroll depth listener
    useEffect(() => {
        const handleScroll = () => {
            const h = document.documentElement;
            const b = document.body;
            const st = 'scrollTop', sh = 'scrollHeight';
            const percent = Math.round(((h[st] || b[st]) / ((h[sh] || b[sh]) - h.clientHeight)) * 100);
            if (!isNaN(percent) && percent > maxScrollRef.current) {
                maxScrollRef.current = Math.min(100, Math.max(0, percent));
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [location.pathname]);

    // Helper: Toggle Admin Exclusion
    const toggleAdminExclusion = () => {
        setIsExcludedAdmin(prev => {
            const nextVal = !prev;
            localStorage.setItem('kubik_ignore_tracking', nextVal ? 'true' : 'false');
            return nextVal;
        });
    };

    // Send analytics payload
    const sendAnalyticsPing = async (payload) => {
        // Exclude if Admin flag enabled or if on Admin / Analytics routes
        if (isExcludedAdmin) return;
        const currentPath = location.pathname;
        if (currentPath.startsWith('/admin') || currentPath === '/analytics') return;

        if (!visitorIdRef.current || !sessionIdRef.current) return;

        const urlParams = new URLSearchParams(window.location.search);
        const isRecruiterRef = urlParams.get('ref') === 'recruiter' || urlParams.get('recruiter') === 'true';

        let userType = isRecruiterRef ? 'recruiter' : 'anonymous';
        let userInfo = {};

        try {
            const token = localStorage.getItem('token');
            const captainToken = localStorage.getItem('captain-token');
            if (token) userType = isRecruiterRef ? 'recruiter' : 'user';
            else if (captainToken) userType = 'captain';
        } catch (e) { }

        const fullPayload = {
            sessionId: sessionIdRef.current,
            visitorId: visitorIdRef.current,
            userType,
            userInfo,
            referrer: document.referrer || '',
            screenResolution: window.screen ? `${window.screen.width}x${window.screen.height}` : '',
            language: navigator.language || '',
            connectionType: navigator.connection?.effectiveType || '',
            scrollDepth: maxScrollRef.current || 0,
            isExcludedAdmin,
            ...payload
        };

        try {
            if (navigator.sendBeacon && payload.isUnload) {
                const blob = new Blob([JSON.stringify(fullPayload)], { type: 'application/json' });
                navigator.sendBeacon(`${backendUrl}/analytics/track`, blob);
            } else {
                fetch(`${backendUrl}/analytics/track`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(fullPayload),
                    keepalive: true
                }).catch(() => { });
            }
        } catch (err) { }
    };

    // Track Route Changes
    useEffect(() => {
        const currentRoute = location.pathname;
        if (currentRoute.startsWith('/admin') || currentRoute === '/analytics') return;

        const now = Date.now();
        const durationDelta = Math.max(1, Math.round((now - routeStartTimeRef.current) / 1000));

        sendAnalyticsPing({
            route: currentRoute,
            pageTitle: document.title || currentRoute,
            durationDelta
        });

        activeRouteRef.current = currentRoute;
        routeStartTimeRef.current = now;
        maxScrollRef.current = 0; // reset scroll for new route
    }, [location.pathname]);

    // Heartbeat Timer (Every 15s)
    useEffect(() => {
        const interval = setInterval(() => {
            if (location.pathname.startsWith('/admin') || location.pathname === '/analytics') return;
            sendAnalyticsPing({
                route: activeRouteRef.current,
                pageTitle: document.title || activeRouteRef.current,
                durationDelta: 15
            });
        }, 15000);

        return () => clearInterval(interval);
    }, [location.pathname]);

    // Custom Event Tracker
    const trackEvent = (eventName, payload = {}) => {
        if (location.pathname.startsWith('/admin') || location.pathname === '/analytics') return;
        sendAnalyticsPing({
            route: activeRouteRef.current,
            event: { name: eventName, payload }
        });
    };

    return (
        <AnalyticsContext.Provider value={{ trackEvent, isExcludedAdmin, toggleAdminExclusion }}>
            {children}
        </AnalyticsContext.Provider>
    );
};

export const useAnalytics = () => {
    const context = useContext(AnalyticsContext);
    if (!context) {
        return { trackEvent: () => { }, isExcludedAdmin: false, toggleAdminExclusion: () => { } };
    }
    return context;
};
