const VisitorSession = require('../models/visitorSession.model');
const axios = require('axios');

// Helper: Simple user agent parser
function parseUserAgent(ua = '') {
    let browser = 'Unknown Browser';
    let os = 'Unknown OS';
    let deviceType = 'Desktop';

    if (/mobile/i.test(ua)) deviceType = 'Mobile';
    else if (/tablet|ipad/i.test(ua)) deviceType = 'Tablet';

    if (/chrome|crios/i.test(ua) && !/edg/i.test(ua)) browser = 'Chrome';
    else if (/safari/i.test(ua) && !/chrome/i.test(ua)) browser = 'Safari';
    else if (/firefox|fxios/i.test(ua)) browser = 'Firefox';
    else if (/edg/i.test(ua)) browser = 'Edge';

    if (/macintosh|mac os x/i.test(ua)) os = 'macOS';
    else if (/windows/i.test(ua)) os = 'Windows';
    else if (/iphone|ipad|ipod/i.test(ua)) os = 'iOS';
    else if (/android/i.test(ua)) os = 'Android';
    else if (/linux/i.test(ua)) os = 'Linux';

    return { browser, os, deviceType, userAgent: ua };
}

// Memory cache for IP Geolocation to avoid rate limiting
const ipGeoCache = new Map();

async function getGeoInfo(ip) {
    if (!ip || ip === '127.0.0.1' || ip === '::1' || ip.startsWith('192.168.') || ip.startsWith('10.')) {
        return { country: 'Local Network', countryCode: 'LOCAL', regionName: 'Local', city: 'Localhost', isp: 'Internal' };
    }
    if (ipGeoCache.has(ip)) {
        return ipGeoCache.get(ip);
    }
    try {
        const response = await axios.get(`http://ip-api.com/json/${ip}?fields=status,country,countryCode,regionName,city,isp`, { timeout: 2500 });
        if (response.data && response.data.status === 'success') {
            const geoData = {
                country: response.data.country || 'Unknown',
                countryCode: response.data.countryCode || '',
                regionName: response.data.regionName || '',
                city: response.data.city || 'Unknown',
                isp: response.data.isp || ''
            };
            ipGeoCache.set(ip, geoData);
            return geoData;
        }
    } catch (err) {
        // Fallback silently if lookup fails
    }
    return { country: 'Unknown', countryCode: '', regionName: '', city: 'Unknown', isp: '' };
}

// Helper to construct date range filter
function buildDateQuery(timeRange, startDate, endDate) {
    const now = new Date();
    if (timeRange === 'today') {
        const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        return { lastActive: { $gte: startOfDay } };
    } else if (timeRange === 'yesterday') {
        const startOfYesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
        const endOfYesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        return { lastActive: { $gte: startOfYesterday, $lt: endOfYesterday } };
    } else if (timeRange === 'week') {
        const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        return { lastActive: { $gte: sevenDaysAgo } };
    } else if (timeRange === 'month') {
        const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        return { lastActive: { $gte: thirtyDaysAgo } };
    } else if (timeRange === 'custom' && (startDate || endDate)) {
        const dateFilter = {};
        if (startDate) dateFilter.$gte = new Date(startDate);
        if (endDate) {
            const endD = new Date(endDate);
            endD.setHours(23, 59, 59, 999);
            dateFilter.$lte = endD;
        }
        return { lastActive: dateFilter };
    }
    return {};
}

// Track session heartbeat, route view, or custom event
exports.trackSession = async (req, res) => {
    let body = req.body || {};
    if (typeof body === 'string' || Buffer.isBuffer(body)) {
        try {
            body = JSON.parse(body.toString());
        } catch (e) {
            body = {};
        }
    }

    const {
        sessionId,
        visitorId,
        route,
        pageTitle,
        durationDelta = 0,
        event,
        userType,
        userInfo,
        referrer,
        isExcludedAdmin = false,
        screenResolution = '',
        language = '',
        connectionType = '',
        scrollDepth = 0
    } = body;

    // Skip tracking if flagged as excluded admin or if route is admin page
    if (isExcludedAdmin || route === '/admin' || (route && route.startsWith('/admin')) || route === '/analytics') {
        return res.status(200).json({ success: true, message: 'Tracking skipped (Admin Excluded)' });
    }

    if (!sessionId || !visitorId) {
        return res.status(400).json({ success: false, message: 'sessionId and visitorId are required' });
    }

    // Get Client IP (supporting proxies)
    let rawIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '';
    if (rawIp.includes(',')) rawIp = rawIp.split(',')[0].trim();
    if (rawIp.startsWith('::ffff:')) rawIp = rawIp.substring(7);

    const MAX_ATTEMPTS = 5;
    let attempts = 0;

    while (attempts < MAX_ATTEMPTS) {
        attempts++;
        try {
            let session = await VisitorSession.findOne({ sessionId });

            if (!session) {
                const geo = await getGeoInfo(rawIp);
                const device = parseUserAgent(req.headers['user-agent']);
                device.screenResolution = screenResolution;
                device.language = language;
                device.connectionType = connectionType;

                // Calculate overall visit count for this visitorId / IP
                const previousSessionsCount = await VisitorSession.countDocuments({
                    $or: [{ visitorId }, { ipAddress: rawIp }]
                });

                session = new VisitorSession({
                    sessionId,
                    visitorId,
                    ipAddress: rawIp,
                    geo,
                    device,
                    userType: userType || 'anonymous',
                    userRef: userInfo || {},
                    referrer: referrer || req.headers.referer || '',
                    entryRoute: route || '/',
                    visitCount: previousSessionsCount + 1,
                    maxScrollDepth: scrollDepth || 0,
                    pageViews: route ? [{ route, pageTitle: pageTitle || route, timestamp: new Date(), durationSeconds: 0, scrollDepth: scrollDepth || 0 }] : [],
                    events: event ? [{ eventName: event.name, payload: event.payload || {}, timestamp: new Date() }] : []
                });
            } else {
                session.lastActive = new Date();

                if (userType && userType !== 'anonymous') {
                    session.userType = userType;
                }
                if (userInfo && Object.keys(userInfo).length > 0) {
                    session.userRef = { ...session.userRef, ...userInfo };
                }
                if (scrollDepth > (session.maxScrollDepth || 0)) {
                    session.maxScrollDepth = scrollDepth;
                }

                // Update duration spent
                if (durationDelta > 0) {
                    session.totalTimeSpent = (session.totalTimeSpent || 0) + durationDelta;
                    if (session.pageViews && session.pageViews.length > 0) {
                        const lastPv = session.pageViews[session.pageViews.length - 1];
                        if (!route || lastPv.route === route) {
                            lastPv.durationSeconds = (lastPv.durationSeconds || 0) + durationDelta;
                            if (scrollDepth > (lastPv.scrollDepth || 0)) {
                                lastPv.scrollDepth = scrollDepth;
                            }
                        }
                    }
                }

                // New Route Visit
                if (route) {
                    const lastPv = session.pageViews && session.pageViews.length > 0 ? session.pageViews[session.pageViews.length - 1] : null;
                    if (!lastPv || lastPv.route !== route || (new Date() - new Date(lastPv.timestamp)) > 2000) {
                        session.pageViews.push({
                            route,
                            pageTitle: pageTitle || route,
                            timestamp: new Date(),
                            durationSeconds: 0,
                            scrollDepth: scrollDepth || 0
                        });
                    }
                }

                // Custom Event
                if (event && event.name) {
                    session.events.push({
                        eventName: event.name,
                        payload: event.payload || {},
                        timestamp: new Date()
                    });
                }
            }

            session.calculateInterestScore();
            await session.save();

            return res.status(200).json({
                success: true,
                sessionId: session.sessionId,
                interestScore: session.interestScore
            });

        } catch (err) {
            if ((err.name === 'VersionError' || err.code === 11000) && attempts < MAX_ATTEMPTS) {
                // Wait briefly for concurrent write to complete before retrying with fresh doc
                await new Promise(r => setTimeout(r, 15 * attempts));
                continue;
            }
            console.error('Analytics tracking error:', err);
            return res.status(500).json({ success: false, error: err.message });
        }
    }
};

// GET Dashboard Aggregated Analytics & Visitor List
exports.getDashboardAnalytics = async (req, res) => {
    try {
        const { limit = 50, page = 1, interest, search, timeRange = 'all', startDate, endDate } = req.query;

        // Base query excluding admin-flagged sessions
        const query = { isExcludedAdmin: { $ne: true } };

        // Apply Time Range / Date Filter
        const dateQuery = buildDateQuery(timeRange, startDate, endDate);
        if (dateQuery.lastActive) {
            query.lastActive = dateQuery.lastActive;
        }

        if (interest) {
            query.interestScore = interest;
        }
        if (search) {
            query.$or = [
                { ipAddress: { $regex: search, $options: 'i' } },
                { 'geo.city': { $regex: search, $options: 'i' } },
                { 'geo.country': { $regex: search, $options: 'i' } },
                { 'device.browser': { $regex: search, $options: 'i' } },
                { 'device.os': { $regex: search, $options: 'i' } },
                { entryRoute: { $regex: search, $options: 'i' } },
                { 'pageViews.route': { $regex: search, $options: 'i' } },
                { 'userRef.name': { $regex: search, $options: 'i' } },
                { 'userRef.email': { $regex: search, $options: 'i' } }
            ];
        }

        const skip = (parseInt(page) - 1) * parseInt(limit);

        const [sessions, totalCount] = await Promise.all([
            VisitorSession.find(query)
                .sort({ lastActive: -1 })
                .skip(skip)
                .limit(parseInt(limit))
                .lean(),
            VisitorSession.countDocuments(query)
        ]);

        // Aggregate Overview Statistics based on current date query
        const fifteenMinsAgo = new Date(Date.now() - 15 * 60 * 1000);

        const aggregateMatch = { isExcludedAdmin: { $ne: true } };
        if (dateQuery.lastActive) {
            aggregateMatch.lastActive = dateQuery.lastActive;
        }

        const statsAggregate = await VisitorSession.aggregate([
            { $match: aggregateMatch },
            {
                $facet: {
                    totalMetrics: [
                        {
                            $group: {
                                _id: null,
                                totalSessions: { $sum: 1 },
                                totalTimeSpent: { $sum: '$totalTimeSpent' },
                                totalPageViews: { $sum: { $size: '$pageViews' } }
                            }
                        }
                    ],
                    activeLiveCount: [
                        { $match: { lastActive: { $gte: fifteenMinsAgo } } },
                        { $count: 'count' }
                    ],
                    interestBreakdown: [
                        { $group: { _id: '$interestScore', count: { $sum: 1 } } }
                    ],
                    topRoutes: [
                        { $unwind: '$pageViews' },
                        { $group: { _id: '$pageViews.route', count: { $sum: 1 } } },
                        { $sort: { count: -1 } },
                        { $limit: 8 }
                    ],
                    deviceBreakdown: [
                        { $group: { _id: '$device.deviceType', count: { $sum: 1 } } }
                    ]
                }
            }
        ]);

        const metrics = statsAggregate[0]?.totalMetrics[0] || { totalSessions: 0, totalTimeSpent: 0, totalPageViews: 0 };
        const activeLive = statsAggregate[0]?.activeLiveCount[0]?.count || 0;
        const interestBreakdown = (statsAggregate[0]?.interestBreakdown || []).reduce((acc, curr) => {
            acc[curr._id] = curr.count;
            return acc;
        }, { 'High Interest': 0, 'Moderate': 0, 'Browsing': 0 });

        res.status(200).json({
            success: true,
            overview: {
                totalVisitors: metrics.totalSessions,
                totalPageViews: metrics.totalPageViews,
                activeLiveVisitors: activeLive,
                avgTimeSpentSeconds: metrics.totalSessions ? Math.round(metrics.totalTimeSpent / metrics.totalSessions) : 0,
                interestBreakdown,
                topRoutes: statsAggregate[0]?.topRoutes || [],
                deviceBreakdown: statsAggregate[0]?.deviceBreakdown || []
            },
            sessions,
            pagination: {
                total: totalCount,
                page: parseInt(page),
                limit: parseInt(limit),
                pages: Math.ceil(totalCount / parseInt(limit))
            }
        });

    } catch (err) {
        console.error('Error fetching analytics dashboard:', err);
        res.status(500).json({ success: false, error: err.message });
    }
};

// GET Single Session Detail with Timeline
exports.getSessionDetail = async (req, res) => {
    try {
        const { sessionId } = req.params;
        const session = await VisitorSession.findOne({ sessionId }).lean();
        if (!session) {
            return res.status(404).json({ success: false, message: 'Session not found' });
        }
        res.status(200).json({ success: true, session });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// DELETE Clear Analytics logs
exports.clearAnalyticsData = async (req, res) => {
    try {
        await VisitorSession.deleteMany({});
        res.status(200).json({ success: true, message: 'All analytics tracking data cleared.' });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};
