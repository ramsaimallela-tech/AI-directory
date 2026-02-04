export const tools = [
    {
        id: "chatgpt",
        name: "ChatGPT",
        description: "The industry standard for conversational AI and writing assistance. Great for coding, brainstorming, and drafting.",
        category: "Agents",
        price: "Freemium",
        rating: 4.8,
        reviews: 12503,
        verified: true,
        logo: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg",
        tags: ["Writing", "Coding", "General"]
    },
    {
        id: "midjourney",
        name: "Midjourney",
        description: "High-fidelity AI image generation tool known for its artistic style and photorealism. Accessed via Discord.",
        category: "Creative",
        price: "Paid",
        rating: 4.9,
        reviews: 8420,
        verified: true,
        logo: "https://upload.wikimedia.org/wikipedia/commons/e/ed/Midjourney_Emblem.png",
        tags: ["Images", "Art", "Design"]
    },
    {
        id: "perplexity",
        name: "Perplexity",
        description: "AI-powered answer engine that provides accurate, cited answers to complex questions. Great for research.",
        category: "Academic",
        price: "Freemium",
        rating: 4.7,
        reviews: 3200,
        verified: true,
        logo: "https://imagedelivery.net/WcOPB1qG5Wz5a95bAF6n6w/dce55574-d4f1-460d-70cc-035272332600/public",
        tags: ["Research", "Search", "Citations"]
    },
    {
        id: "jasper",
        name: "Jasper",
        description: "AI copywriter for enterprise marketing teams. Generates on-brand blog posts, ads, and emails.",
        category: "Business",
        price: "Paid",
        rating: 4.5,
        reviews: 5600,
        verified: false, // Not verified for demo purposes
        logo: "https://assets-global.website-files.com/60e5f2de011b86acebc30db7/60e5f2de011b866c1dc30e38_jasper-logo-icon.svg",
        tags: ["Marketing", "Copywriting", "SEO"]
    },
    {
        id: "flick",
        name: "Flick",
        description: "AI social media marketing platform. Helps transform content, find hashtags, and schedule posts.",
        category: "Social Media",
        price: "Paid",
        rating: 4.3,
        reviews: 980,
        verified: false,
        logo: "https://yt3.googleusercontent.com/ytc/AIdro_k68Z7qW5h5xQ2c9q6y6gZ8z8z8z8z8z8z8=s900-c-k-c0x00ffffff-no-rj",
        tags: ["Instagram", "Curation", "Scheduling"]
    }
];

export const categories = [
    { id: "all", name: "All Tools" },
    { id: "Agents", name: "AI Agents" },
    { id: "Social Media", name: "Social Media" },
    { id: "Academic", name: "Academic & Research" },
    { id: "Business", name: "Business (small)" },
    { id: "Creative", name: "Art & Video" }
];
