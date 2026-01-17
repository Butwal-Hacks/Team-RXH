export const getTimeAgo = (timestamp) => {
    if (!timestamp || isNaN(timestamp)) return "Unknown time";
    const now = Date.now();
    const diff = now - timestamp;

    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const weeks = Math.floor(days / 7);
    const months = Math.floor(days / 30);

    if (seconds < 60) return "Just now";
    if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (days < 7) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (weeks < 4) return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
    return `${months} month${months > 1 ? 's' : ''} ago`;
};

const defaultPosts = [
    {
        postId: 1,
        username: "Anonymous_7x9k2",
        timestamp: Date.now() - 2 * 60 * 60 * 1000, // 2 hours ago
        category: "Anxiety",
        description: "Today was challenging, but I managed to practice deep breathing exercises. Small wins matter. Remember, it's okay to take things one step at a time.",
        initialHeart: 24,
        initialCare: 12,
        initialSad: 3,
        comments: [
            {
                id: 1,
                username: "Anonymous_4k2m9",
                text: "So proud of you! Deep breathing really helps me too. Keep going! 💪",
                timestamp: Date.now() - 1 * 60 * 60 * 1000, // 1 hour ago
            },
            {
                id: 2,
                username: "Anonymous_8p3n7",
                text: "Small wins add up to big victories. You've got this!",
                timestamp: Date.now() - 30 * 60 * 1000, // 30 minutes ago
            }
        ]
    },
    {
        postId: 2,
        username: "Anonymous_3m4p8",
        timestamp: Date.now() - 5 * 60 * 60 * 1000, // 5 hours ago
        category: "Depression",
        description: "Finally went for a walk outside after staying indoors for a week. The fresh air felt amazing. If you're struggling, even a 5-minute walk can help.",
        initialHeart: 45,
        initialCare: 28,
        initialSad: 8,
        comments: [
            {
                id: 1,
                username: "Anonymous_1r5t3",
                text: "That's such a huge step! Nature really does wonders for the mind.",
                timestamp: Date.now() - 4 * 60 * 60 * 1000,
            },
            {
                id: 2,
                username: "Anonymous_6y8u2",
                text: "I needed to hear this today. Going to try a short walk myself.",
                timestamp: Date.now() - 3 * 60 * 60 * 1000,
            },
            {
                id: 3,
                username: "Anonymous_9w4e1",
                text: "Every step counts! So happy for you 🌿",
                timestamp: Date.now() - 2 * 60 * 60 * 1000,
            }
        ]
    },
    {
        postId: 3,
        username: "Anonymous_9f2w5",
        timestamp: Date.now() - 24 * 60 * 60 * 1000, // 1 day ago
        category: "Self-Care",
        description: "Reminder: You don't have to be productive every single day. Rest is not laziness, it's recovery. Be gentle with yourself today. 💙",
        initialHeart: 89,
        initialCare: 34,
        initialSad: 2,
        comments: [
            {
                id: 1,
                username: "Anonymous_2q7w4",
                text: "I really needed this reminder. Thank you for sharing 💙",
                timestamp: Date.now() - 20 * 60 * 60 * 1000,
            },
            {
                id: 2,
                username: "Anonymous_5e3r8",
                text: "Screenshotting this for my bad days. You're absolutely right.",
                timestamp: Date.now() - 18 * 60 * 60 * 1000,
            }
        ]
    },
    {
        postId: 4,
        username: "Anonymous_6t1n3",
        timestamp: Date.now() - 2 * 24 * 60 * 60 * 1000, // 2 days ago
        category: "Stress",
        description: "Work has been overwhelming lately. Started journaling before bed and it's helping me process my thoughts. What techniques work for you?",
        initialHeart: 31,
        initialCare: 19,
        initialSad: 11,
        comments: [
            {
                id: 1,
                username: "Anonymous_7h2j5",
                text: "Journaling is amazing! I also find that a 10-minute meditation helps clear my mind.",
                timestamp: Date.now() - 1.5 * 24 * 60 * 60 * 1000,
            },
            {
                id: 2,
                username: "Anonymous_3k9l1",
                text: "I do a brain dump before bed - just write everything down without filtering. Works wonders!",
                timestamp: Date.now() - 1.2 * 24 * 60 * 60 * 1000,
            },
            {
                id: 3,
                username: "Anonymous_8m4n6",
                text: "Progressive muscle relaxation has been a game changer for my work stress.",
                timestamp: Date.now() - 1 * 24 * 60 * 60 * 1000,
            }
        ]
    },
    {
        postId: 5,
        username: "Anonymous_2h8v4",
        timestamp: Date.now() - 3 * 24 * 60 * 60 * 1000, // 3 days ago
        category: "Loneliness",
        description: "Moving to a new city has been isolating. Trying to remind myself that building connections takes time. If anyone else feels this way, you're not alone.",
        initialHeart: 56,
        initialCare: 42,
        initialSad: 15,
        comments: [
            {
                id: 1,
                username: "Anonymous_4p7q2",
                text: "I moved 6 months ago and it gets better, I promise. Try local meetup groups!",
                timestamp: Date.now() - 2.5 * 24 * 60 * 60 * 1000,
            },
            {
                id: 2,
                username: "Anonymous_1s5t9",
                text: "Feeling the same way right now. Thank you for putting this into words.",
                timestamp: Date.now() - 2 * 24 * 60 * 60 * 1000,
            }
        ]
    },
    {
        postId: 6,
        username: "Anonymous_5q7j1",
        timestamp: Date.now() - 4 * 24 * 60 * 60 * 1000, // 4 days ago
        category: "Recovery",
        description: "One year sober today. Never thought I'd make it here. To anyone fighting addiction - every single day counts. You've got this. 🌟",
        initialHeart: 127,
        initialCare: 65,
        initialSad: 4,
        comments: [
            {
                id: 1,
                username: "Anonymous_9u3i7",
                text: "CONGRATULATIONS! 🎉 One year is incredible! You should be so proud!",
                timestamp: Date.now() - 3.8 * 24 * 60 * 60 * 1000,
            },
            {
                id: 2,
                username: "Anonymous_2o6p4",
                text: "This gives me so much hope. Day 45 here. Thank you for sharing your journey.",
                timestamp: Date.now() - 3.5 * 24 * 60 * 60 * 1000,
            },
            {
                id: 3,
                username: "Anonymous_7a1s8",
                text: "You're an inspiration! Keep shining 🌟",
                timestamp: Date.now() - 3 * 24 * 60 * 60 * 1000,
            },
            {
                id: 4,
                username: "Anonymous_5d2f6",
                text: "One day at a time. You've proven it's possible. Thank you!",
                timestamp: Date.now() - 2.5 * 24 * 60 * 60 * 1000,
            }
        ]
    },
    {
        postId: 7,
        username: "Anonymous_8r3c6",
        timestamp: Date.now() - 5 * 24 * 60 * 60 * 1000, // 5 days ago
        category: "Grief",
        description: "Lost my grandmother last month. Some days are harder than others. Thank you to this community for being a safe space to share. Healing isn't linear.",
        initialHeart: 78,
        initialCare: 93,
        initialSad: 47,
        comments: [
            {
                id: 1,
                username: "Anonymous_3g8h2",
                text: "Sending you so much love and comfort. Grief is hard but you're not alone. 💙",
                timestamp: Date.now() - 4.5 * 24 * 60 * 60 * 1000,
            },
            {
                id: 2,
                username: "Anonymous_6j4k9",
                text: "I lost mine last year. It does get easier to carry, even if it never fully goes away. Hugs.",
                timestamp: Date.now() - 4 * 24 * 60 * 60 * 1000,
            },
            {
                id: 3,
                username: "Anonymous_1l7m3",
                text: "Thank you for sharing. Your grandmother would be proud of your strength.",
                timestamp: Date.now() - 3.5 * 24 * 60 * 60 * 1000,
            }
        ]
    }
];

// Load posts from localStorage or use defaults
const loadPosts = () => {
    const stored = localStorage.getItem('posts');
    if (stored) {
        try {
            const parsed = JSON.parse(stored);
            return [...defaultPosts, ...parsed];
        } catch (e) {
            return defaultPosts;
        }
    }
    return defaultPosts;
};

export const posts = loadPosts();
