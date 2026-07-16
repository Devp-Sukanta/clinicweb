export const MOCK_USER = {
  id: 'u1',
  name: 'Sarah Chen',
  email: 'sarah.chen@example.com',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  level: 12,
  xp: 450,
  nextLevelXp: 1000,
  streak: 8,
  enrolledCourses: ['c1', 'c2'],
  meditationMinutes: 1240,
};

export const MOCK_COURSES = [
  {
    id: 'c1',
    title: 'Mindfulness for Beginners',
    instructor: 'Dr. Elena Rossi',
    thumbnail: 'https://picsum.photos/seed/meditation/800/600',
    progress: 65,
    category: 'Foundations',
    lessons: 12,
    description: 'Learn the core principles of mindfulness and how to apply them to your daily life.',
  },
  {
    id: 'c2',
    title: 'Advanced Breathing Techniques',
    instructor: 'Master Wei',
    thumbnail: 'https://picsum.photos/seed/breath/800/600',
    progress: 30,
    category: 'Practice',
    lessons: 8,
    description: 'Master ancient Pranayama techniques to control your energy and focus.',
  },
  {
    id: 'c3',
    title: 'Emotional Resilience',
    instructor: 'James Wilson',
    thumbnail: 'https://picsum.photos/seed/resilience/800/600',
    progress: 0,
    category: 'Psychology',
    lessons: 15,
    description: 'Build the mental strength to bounce back from life\'s challenges.',
  },
];

export const MOCK_MEDITATIONS = [
  {
    id: 'm1',
    title: 'Morning Clarity',
    duration: 600,
    category: 'Daily',
    thumbnail: 'https://picsum.photos/seed/morning/400/400',
  },
  {
    id: 'm2',
    title: 'Deep Sleep Journey',
    duration: 1200,
    category: 'Sleep',
    thumbnail: 'https://picsum.photos/seed/sleep/400/400',
  },
  {
    id: 'm3',
    title: 'Stress Release',
    duration: 300,
    category: 'Quick Fix',
    thumbnail: 'https://picsum.photos/seed/stress/400/400',
  },
];

export const MOCK_ORDERS = [
  { id: 'ORD-001', date: '2024-03-15', item: 'Infinite Mindfulness Course', amount: 49.99, status: 'completed' },
  { id: 'ORD-002', date: '2024-02-28', item: 'Zen Master Subscription', amount: 9.99, status: 'completed' },
];

export const MOCK_FORUM_POSTS = [
  {
    id: 'p1',
    author: 'David L.',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    title: 'Tips for consistent morning practice?',
    content: 'I struggle to meditate more than 5 minutes before my kids wake up. Any advice?',
    likes: 24,
    replies: 8,
    timestamp: '2h ago',
  },
  {
    id: 'p2',
    author: 'Aria S.',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aria',
    title: 'The Deep Sleep meditation is a game changer!',
    content: 'Finally slept 8 hours straight. Truly grateful for this community.',
    likes: 56,
    replies: 12,
    timestamp: '5h ago',
  },
];


export const dummyDoctors = [
    {
        _id: "1",
        name: "Dr. Rahul Sharma",
        specialization: "Cardiologist",
        qualification: "MBBS, MD",
        experience: 12,
        consultationFee: 600,
        gender: "Male",
        isActive: true,
        profileImage:
            "https://i.pravatar.cc/300?img=12",
    },
    {
        _id: "2",
        name: "Dr. Priya Roy",
        specialization: "Dermatologist",
        qualification: "MBBS, DDVL",
        experience: 8,
        consultationFee: 500,
        gender: "Female",
        isActive: true,
        profileImage:
            "https://i.pravatar.cc/300?img=20",
    },
];


export const dummyBlogs = [
  {
    _id: "1",
    title: "Getting Started with React",
    coverImage: "https://picsum.photos/80/80?1",
    status: "Published",
    createdAt: "15 Jul 2026",
  },
  {
    _id: "2",
    title: "Node.js Authentication Guide",
    coverImage: "https://picsum.photos/80/80?2",
    status: "Draft",
    createdAt: "13 Jul 2026",
  },
  {
    _id: "3",
    title: "MongoDB Aggregation Pipeline",
    coverImage: "https://picsum.photos/80/80?3",
    status: "Published",
    createdAt: "10 Jul 2026",
  },
  {
    _id: "4",
    title: "Understanding JWT Authentication",
    coverImage: "https://picsum.photos/80/80?4",
    status: "Draft",
    createdAt: "09 Jul 2026",
  },
  {
    _id: "5",
    title: "Mastering Tailwind CSS",
    coverImage: "https://picsum.photos/80/80?5",
    status: "Published",
    createdAt: "08 Jul 2026",
  },
  {
    _id: "6",
    title: "React Performance Tips",
    coverImage: "https://picsum.photos/80/80?6",
    status: "Published",
    createdAt: "07 Jul 2026",
  },
  {
    _id: "7",
    title: "Building REST APIs with Express",
    coverImage: "https://picsum.photos/80/80?7",
    status: "Draft",
    createdAt: "06 Jul 2026",
  },
  {
    _id: "8",
    title: "MongoDB Indexing Explained",
    coverImage: "https://picsum.photos/80/80?8",
    status: "Published",
    createdAt: "05 Jul 2026",
  },
  {
    _id: "9",
    title: "Deploy MERN App to VPS",
    coverImage: "https://picsum.photos/80/80?9",
    status: "Draft",
    createdAt: "04 Jul 2026",
  },
];