const mongoose = require('mongoose');

const pageViewSchema = new mongoose.Schema({
    route: { type: String, required: true },
    pageTitle: { type: String, default: '' },
    timestamp: { type: Date, default: Date.now },
    durationSeconds: { type: Number, default: 0 },
    scrollDepth: { type: Number, default: 0 } // Max scroll percentage (0 - 100%)
});

const eventSchema = new mongoose.Schema({
    eventName: { type: String, required: true },
    payload: { type: mongoose.Schema.Types.Mixed, default: {} },
    timestamp: { type: Date, default: Date.now }
});

const visitorSessionSchema = new mongoose.Schema({
    sessionId: { type: String, required: true, unique: true, index: true },
    visitorId: { type: String, required: true, index: true },
    ipAddress: { type: String, required: true, index: true },
    geo: {
        country: { type: String, default: 'Unknown' },
        countryCode: { type: String, default: '' },
        regionName: { type: String, default: '' },
        city: { type: String, default: 'Unknown' },
        isp: { type: String, default: '' }
    },
    device: {
        userAgent: { type: String, default: '' },
        browser: { type: String, default: 'Unknown' },
        os: { type: String, default: 'Unknown' },
        deviceType: { type: String, default: 'Desktop' },
        screenResolution: { type: String, default: '' },
        language: { type: String, default: '' },
        connectionType: { type: String, default: '' }
    },
    userType: {
        type: String,
        enum: ['anonymous', 'user', 'captain', 'recruiter'],
        default: 'anonymous'
    },
    userRef: {
        id: { type: String, default: null },
        email: { type: String, default: null },
        name: { type: String, default: null },
        role: { type: String, default: null }
    },
    referrer: { type: String, default: '' },
    entryRoute: { type: String, default: '/' },
    pageViews: [pageViewSchema],
    events: [eventSchema],
    totalTimeSpent: { type: Number, default: 0 }, // in seconds
    maxScrollDepth: { type: Number, default: 0 },
    visitCount: { type: Number, default: 1 },
    isExcludedAdmin: { type: Boolean, default: false, index: true },
    interestScore: {
        type: String,
        enum: ['High Interest', 'Moderate', 'Browsing'],
        default: 'Browsing'
    },
    firstSeen: { type: Date, default: Date.now },
    lastActive: { type: Date, default: Date.now }
}, {
    timestamps: true
});

// Helper calculation to calculate engagement interest score
visitorSessionSchema.methods.calculateInterestScore = function () {
    const totalViews = this.pageViews ? this.pageViews.length : 0;
    const timeSpent = this.totalTimeSpent || 0;
    const eventCount = this.events ? this.events.length : 0;
    const scrollDepth = this.maxScrollDepth || 0;
    const visitedHighValuePages = this.pageViews ? this.pageViews.some(pv =>
        ['/architecture', '/ride', '/captains/home', '/home', '/drive'].includes(pv.route)
    ) : false;

    if ((timeSpent > 100 && totalViews >= 3) || (visitedHighValuePages && timeSpent > 45) || eventCount >= 3 || scrollDepth > 75 || this.userType === 'recruiter') {
        this.interestScore = 'High Interest';
    } else if (timeSpent > 25 || totalViews >= 2) {
        this.interestScore = 'Moderate';
    } else {
        this.interestScore = 'Browsing';
    }
    return this.interestScore;
};

module.exports = mongoose.model('VisitorSession', visitorSessionSchema);
