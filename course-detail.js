const svgIcons = {
    chart: `<svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
    community: `<svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    target: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
    mentor: `<svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    analysis: `<svg viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
    alert: `<svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    traders: `<svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    rocket: `<svg viewBox="0 0 24 24"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>`,
    live: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"/></svg>`,
    review: `<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,
    trophy: `<svg viewBox="0 0 24 24"><polyline points="8 21 12 17 16 21"/><line x1="12" y1="17" x2="12" y2="11"/><path d="M7 4H4a2 2 0 0 0-2 2v1a5 5 0 0 0 5 5"/><path d="M17 4h3a2 2 0 0 1 2 2v1a5 5 0 0 1-5 5"/><rect x="7" y="2" width="10" height="9" rx="1"/></svg>`,
    video: `<svg viewBox="0 0 24 24"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>`,
    chat: `<svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
    brain: `<svg viewBox="0 0 24 24"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-1.14"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-1.14"/></svg>`,
    mic: `<svg viewBox="0 0 24 24"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`,
    handshake: `<svg viewBox="0 0 24 24"><path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 0C1.46 6.7 1.33 10.28 4 13l8 8 8-8c2.67-2.72 2.54-6.3.42-8.42z"/></svg>`,
    book: `<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    globe: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`
};

const courses = {
    'basics-advanced': {
        tag: 'BASICS TO ADVANCED',
        title: 'Basics to Advanced Course + VIP Community',
        subtitle: 'A complete trading education from the ground up, bundled with exclusive VIP community access',
        description: 'This is our flagship program at Pip Labs. Starting from absolute basics — charts, candlesticks, market structure — all the way to advanced strategies like Smart Money Concepts, ICT, and risk management. Bundled with lifetime VIP community access where you get daily trade ideas, live discussions, and direct mentor support.',
        image: 'https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=600&h=400&fit=crop',
        duration: 'Self-Paced',
        level: 'Beginner to Advanced',
        format: 'Online + Community',
        features: [
            {
                title: 'Basics to Advanced Curriculum',
                description: 'From candlesticks and market structure to advanced SMC and ICT concepts'
            },
            {
                title: 'VIP Community Access',
                description: 'Daily trade ideas, live discussions, and peer support'
            },
            {
                title: 'Mentor Support',
                description: 'Direct access to mentors for doubt clearing and guidance'
            }
        ],
        highlights: [
            { icon: 'chart', title: 'Full Curriculum', description: 'Basics to advanced' },
            { icon: 'community', title: 'VIP Community', description: 'Active trader network' },
            { icon: 'target', title: 'Practical Focus', description: 'Real market strategies' },
            { icon: 'mentor', title: 'Mentor Access', description: 'Continuous support' }
        ]
    },
    'vip-community': {
        tag: 'VIP COMMUNITY',
        title: 'VIP Community Access',
        subtitle: 'Join an exclusive community of serious traders with daily insights and live discussions',
        description: 'The Pip Labs VIP Community is where serious traders come to grow together. Get access to daily market analysis, live trade setups, real-time alerts, and direct interaction with Jayant Chaudhary and the mentorship team. Whether you are a beginner or an experienced trader, the community keeps you sharp and consistent.',
        image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&h=400&fit=crop',
        duration: 'Monthly / Lifetime',
        level: 'All Levels',
        format: 'Online Community',
        features: [
            {
                title: 'Daily Trade Ideas',
                description: 'Fresh setups and market analysis every day'
            },
            {
                title: 'Live Discussions',
                description: 'Real-time chat with mentors and fellow traders'
            },
            {
                title: 'Exclusive Alerts',
                description: 'Get notified on high-probability trade setups'
            }
        ],
        highlights: [
            { icon: 'analysis', title: 'Daily Analysis', description: 'Market insights daily' },
            { icon: 'alert', title: 'Live Alerts', description: 'Real-time trade setups' },
            { icon: 'mentor', title: 'Mentor Access', description: 'Direct interaction' },
            { icon: 'traders', title: '3500+ Traders', description: 'Strong community' }
        ]
    },
    'advanced-mentorship': {
        tag: 'COMING SOON',
        title: 'Advanced Profit Mentorship Program (Live)',
        subtitle: 'A live, high-intensity mentorship program to take your trading to the next level',
        description: 'The Advanced Profit Mentorship Program is a live, high-intensity program designed for traders who already have a foundation and want to go deeper. Covering advanced strategies, real-time trade execution, psychology, and personalized feedback — this program is built to create consistently profitable traders. Coming soon — register your interest now.',
        image: 'https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?w=600&h=400&fit=crop',
        duration: 'Coming Soon',
        level: 'Intermediate to Advanced',
        format: 'Live Online Sessions',
        features: [
            {
                title: 'Advanced Strategy Sessions',
                description: 'Deep dive into high-probability trading setups'
            },
            {
                title: 'Live Trade Execution',
                description: 'Trade alongside the mentor in real market conditions'
            },
            {
                title: 'Personalized Feedback',
                description: 'Get your trades reviewed and critiqued by experts'
            }
        ],
        highlights: [
            { icon: 'rocket', title: 'Advanced Level', description: 'Next-level strategies' },
            { icon: 'live', title: 'Live Sessions', description: 'Real-time learning' },
            { icon: 'review', title: 'Trade Reviews', description: 'Personalized feedback' },
            { icon: 'trophy', title: 'Elite Program', description: 'For serious traders' }
        ]
    },
    'live-classes': {
        tag: 'COMING SOON',
        title: 'Live Trading Classes',
        subtitle: 'Interactive live sessions where you trade alongside the mentor in real market conditions',
        description: 'Live Trading Classes at Pip Labs are interactive sessions where you watch, learn, and trade alongside Jayant Chaudhary in real market conditions. Ask questions in real time, understand the thought process behind every trade, and build your own decision-making framework. Coming soon — drop your details to get notified.',
        image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&h=400&fit=crop',
        duration: 'Coming Soon',
        level: 'All Levels',
        format: 'Live Online',
        features: [
            {
                title: 'Real-Time Trading',
                description: 'Watch and learn as trades are executed live'
            },
            {
                title: 'Live Q&A',
                description: 'Get your questions answered instantly during sessions'
            },
            {
                title: 'Market Walkthroughs',
                description: 'Understand market structure and setups in real time'
            }
        ],
        highlights: [
            { icon: 'video', title: 'Live Sessions', description: 'Real-time classes' },
            { icon: 'chat', title: 'Live Q&A', description: 'Instant answers' },
            { icon: 'chart', title: 'Market Analysis', description: 'Live walkthroughs' },
            { icon: 'brain', title: 'Trade Mindset', description: 'Think like a pro' }
        ]
    },
    'workshops': {
        tag: 'COMING SOON',
        title: 'Trading Workshops / Events',
        subtitle: 'Focused workshops and live events covering specific trading topics and market analysis',
        description: 'Pip Labs Workshops and Events are focused, topic-specific sessions designed to give you deep knowledge on a particular area of trading — whether it is Smart Money Concepts, risk management, trading psychology, or market analysis. These are also great networking opportunities to connect with fellow traders and professionals. Coming soon.',
        image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop',
        duration: 'Coming Soon',
        level: 'All Levels',
        format: 'Workshops & Events',
        features: [
            {
                title: 'Topic-Specific Deep Dives',
                description: 'Focused sessions on SMC, psychology, risk management and more'
            },
            {
                title: 'Networking Opportunities',
                description: 'Connect with traders and professionals in the community'
            },
            {
                title: 'Expert-Led Sessions',
                description: 'Learn directly from Jayant Chaudhary and guest experts'
            }
        ],
        highlights: [
            { icon: 'mic', title: 'Expert Sessions', description: 'Industry professionals' },
            { icon: 'handshake', title: 'Networking', description: 'Meet fellow traders' },
            { icon: 'book', title: 'Deep Dives', description: 'Topic-focused learning' },
            { icon: 'globe', title: 'Live Events', description: 'Online & offline' }
        ]
    }
};

function loadCourseData() {
    const urlParams = new URLSearchParams(window.location.search);
    const courseType = urlParams.get('course') || 'basics-advanced';
    const course = courses[courseType] || courses['basics-advanced'];

    document.getElementById('courseTag').textContent = course.tag;
    document.getElementById('courseTitle').textContent = course.title;
    document.getElementById('courseSubtitle').textContent = course.subtitle;
    document.getElementById('courseDescription').textContent = course.description;
    document.getElementById('courseImage').querySelector('img').src = course.image;
    document.getElementById('courseDuration').textContent = course.duration;
    document.getElementById('courseLevel').textContent = course.level;
    document.getElementById('courseFormat').textContent = course.format;

    const featuresList = document.getElementById('featuresList');
    featuresList.innerHTML = course.features.map(feature => `
        <div class="feature-item-detail">
            <div class="feature-icon-detail">✓</div>
            <div>
                <h4>${feature.title}</h4>
                <p>${feature.description}</p>
            </div>
        </div>
    `).join('');

    const highlightsGrid = document.getElementById('highlightsGrid');
    highlightsGrid.innerHTML = course.highlights.map(highlight => `
        <div class="highlight-card">
            <div class="highlight-icon">${svgIcons[highlight.icon] || ''}</div>
            <h4>${highlight.title}</h4>
            <p>${highlight.description}</p>
        </div>
    `).join('');
}

document.getElementById('getStartedBtn').addEventListener('click', (e) => {
    e.preventDefault();
    const urlParams = new URLSearchParams(window.location.search);
    const courseType = urlParams.get('course') || 'offline';
    window.location.href = `payment.html?course=${courseType}`;
});

loadCourseData();
