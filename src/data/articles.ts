export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  category: string;
  tags: string[];
  readTime: number;
  featured: boolean;
  imageUrl: string;
}

export const articles: Article[] = [
  {
    id: "ai-revolution-2024",
    title:
      "The AI Revolution: How Machine Learning is Transforming Software Development",
    excerpt:
      "Exploring the latest advancements in AI-powered development tools and their impact on the future of programming.",
    content:
      "The landscape of software development is undergoing a dramatic transformation thanks to artificial intelligence and machine learning. From code completion tools like GitHub Copilot to sophisticated debugging assistants, AI is revolutionizing how we write, test, and maintain code...",
    author: "Alex Chen",
    publishedAt: "2024-01-15",
    category: "Artificial Intelligence",
    tags: ["AI", "Machine Learning", "Development Tools", "Automation"],
    readTime: 8,
    featured: true,
    imageUrl:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
  },
  {
    id: "web3-blockchain-future",
    title: "Web3 and Blockchain: Building the Decentralized Internet",
    excerpt:
      "Understanding the fundamentals of Web3 technology and its potential to reshape how we interact with the internet.",
    content:
      "Web3 represents a paradigm shift towards a decentralized internet built on blockchain technology. This new model promises to give users more control over their data while enabling new forms of digital ownership and interaction...",
    author: "Sarah Johnson",
    publishedAt: "2024-01-12",
    category: "Blockchain",
    tags: ["Web3", "Blockchain", "Cryptocurrency", "Decentralization"],
    readTime: 6,
    featured: true,
    imageUrl:
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=400&fit=crop",
  },
  {
    id: "quantum-computing-breakthrough",
    title: "Quantum Computing: The Next Frontier in Processing Power",
    excerpt:
      "Recent breakthroughs in quantum computing technology and their implications for solving complex computational problems.",
    content:
      "Quantum computing represents one of the most exciting frontiers in technology today. With recent advances in quantum processors and error correction, we're moving closer to practical quantum applications that could revolutionize fields from cryptography to drug discovery...",
    author: "Dr. Michael Roberts",
    publishedAt: "2024-01-10",
    category: "Quantum Computing",
    tags: ["Quantum", "Computing", "Physics", "Innovation"],
    readTime: 10,
    featured: false,
    imageUrl:
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=400&fit=crop",
  },
  {
    id: "cybersecurity-trends-2024",
    title: "Cybersecurity Trends: Protecting Digital Assets in 2024",
    excerpt:
      "An overview of the latest cybersecurity threats and the emerging technologies designed to combat them.",
    content:
      "As our digital landscape continues to expand, cybersecurity threats are becoming more sophisticated and frequent. This article examines the current threat landscape and explores cutting-edge security technologies including zero-trust architecture, AI-powered threat detection, and quantum-resistant encryption...",
    author: "Emma Davis",
    publishedAt: "2024-01-08",
    category: "Cybersecurity",
    tags: ["Security", "Privacy", "Encryption", "Zero Trust"],
    readTime: 7,
    featured: false,
    imageUrl:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=400&fit=crop",
  },
  {
    id: "cloud-native-architecture",
    title: "Cloud-Native Architecture: Scaling Applications for the Modern Era",
    excerpt:
      "Best practices for designing and implementing cloud-native applications using microservices and containerization.",
    content:
      "Cloud-native architecture has become the standard for building scalable, resilient applications. This comprehensive guide covers the key principles of cloud-native development, including microservices design patterns, container orchestration with Kubernetes, and serverless computing models...",
    author: "David Park",
    publishedAt: "2024-01-05",
    category: "Cloud Computing",
    tags: ["Cloud", "Microservices", "Kubernetes", "DevOps"],
    readTime: 9,
    featured: true,
    imageUrl:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop",
  },
  {
    id: "sustainable-tech-green-coding",
    title: "Sustainable Technology: Green Coding and Environmental Impact",
    excerpt:
      "How developers can write more efficient code to reduce energy consumption and environmental impact.",
    content:
      "The technology industry's environmental impact is under increasing scrutiny. This article explores how developers can contribute to sustainability through green coding practices, efficient algorithms, and responsible resource management. We'll examine tools and techniques for measuring and reducing the carbon footprint of software applications...",
    author: "Lisa Thompson",
    publishedAt: "2024-01-03",
    category: "Sustainability",
    tags: ["Green Tech", "Sustainability", "Environment", "Efficiency"],
    readTime: 6,
    featured: false,
    imageUrl:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&h=400&fit=crop",
  },
];

export const categories = [
  "Artificial Intelligence",
  "Blockchain",
  "Quantum Computing",
  "Cybersecurity",
  "Cloud Computing",
  "Sustainability",
];

export const getFeaturedArticles = () =>
  articles.filter((article) => article.featured);
export const getArticlesByCategory = (category: string) =>
  articles.filter((article) => article.category === category);
export const getArticleById = (id: string) =>
  articles.find((article) => article.id === id);
