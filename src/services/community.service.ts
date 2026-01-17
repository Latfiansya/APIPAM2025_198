import { prisma } from '../config/database';

/**
 * Community Service
 * Handles all community-related database operations
 */
export class CommunityService {
    /**
     * Get all posts with optional category filter
     */
    async getPosts(category?: string, userId?: number) {
        const where = category && category !== 'All Posts'
            ? { category: this.mapCategory(category) }
            : {};

        const posts = await prisma.communityPost.findMany({
            where,
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        avatarUrl: true,
                        xpTotal: true,
                    },
                },
                likes: userId ? {
                    where: { userId },
                    select: { id: true },
                } : false,
            },
            orderBy: { createdAt: 'desc' },
        });

        return posts.map(post => ({
            id: String(post.id),
            content: post.content,
            arabicText: post.arabicText,
            category: post.category,
            userName: post.user.name,
            userAvatar: post.user.avatarUrl,
            xpTotal: post.user.xpTotal,
            likesCount: post.likesCount,
            commentsCount: post.commentsCount,
            isLiked: userId ? post.likes.length > 0 : false,
            createdAt: post.createdAt.toISOString(),
        }));
    }

    /**
     * Create a new post
     */
    async createPost(userId: number, content: string, arabicText?: string, category?: string) {
        const post = await prisma.communityPost.create({
            data: {
                userId,
                content,
                arabicText,
                category: category ? this.mapCategory(category) : 'General',
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        avatarUrl: true,
                        xpTotal: true,
                    },
                },
            },
        });

        return {
            id: String(post.id),
            content: post.content,
            arabicText: post.arabicText,
            category: post.category,
            userName: post.user.name,
            userAvatar: post.user.avatarUrl,
            xpTotal: post.user.xpTotal,
            likesCount: 0,
            commentsCount: 0,
            isLiked: false,
            createdAt: post.createdAt.toISOString(),
        };
    }

    /**
     * Like/unlike a post
     */
    async toggleLike(postId: number, userId: number) {
        const existingLike = await prisma.postLike.findUnique({
            where: {
                postId_userId: { postId, userId },
            },
        });

        if (existingLike) {
            // Unlike
            await prisma.$transaction([
                prisma.postLike.delete({
                    where: { id: existingLike.id },
                }),
                prisma.communityPost.update({
                    where: { id: postId },
                    data: { likesCount: { decrement: 1 } },
                }),
            ]);
            return { liked: false };
        } else {
            // Like
            await prisma.$transaction([
                prisma.postLike.create({
                    data: { postId, userId },
                }),
                prisma.communityPost.update({
                    where: { id: postId },
                    data: { likesCount: { increment: 1 } },
                }),
            ]);
            return { liked: true };
        }
    }

    /**
     * Get comments for a post
     */
    async getComments(postId: number) {
        const comments = await prisma.postComment.findMany({
            where: { postId },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        avatarUrl: true,
                    },
                },
            },
            orderBy: { createdAt: 'asc' },
        });

        return comments.map(c => ({
            id: String(c.id),
            content: c.content,
            userName: c.user.name,
            userAvatar: c.user.avatarUrl,
            createdAt: c.createdAt.toISOString(),
        }));
    }

    /**
     * Add a comment to a post
     */
    async addComment(postId: number, userId: number, content: string) {
        const [comment] = await prisma.$transaction([
            prisma.postComment.create({
                data: { postId, userId, content },
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            avatarUrl: true,
                        },
                    },
                },
            }),
            prisma.communityPost.update({
                where: { id: postId },
                data: { commentsCount: { increment: 1 } },
            }),
        ]);

        return {
            id: String(comment.id),
            content: comment.content,
            userName: comment.user.name,
            userAvatar: comment.user.avatarUrl,
            createdAt: comment.createdAt.toISOString(),
        };
    }

    /**
     * Map category string to enum
     */
    private mapCategory(category: string): any {
        const map: Record<string, string> = {
            'Nahwu': 'Grammar',
            'Shorof': 'Grammar',
            'Grammar': 'Grammar',
            'Vocab': 'Vocabulary',
            'Vocabulary': 'Vocabulary',
            'Quranic': 'Pronunciation',
            'Pronunciation': 'Pronunciation',
        };
        return map[category] || 'General';
    }

    /**
     * Seed dummy posts for development/testing
     */
    async seedPosts() {
        // First, get or create a test user
        let testUser = await prisma.user.findFirst({
            where: { email: 'test@takreeb.com' }
        });

        if (!testUser) {
            testUser = await prisma.user.create({
                data: {
                    name: 'Test User',
                    email: 'test@takreeb.com',
                    password: '$2a$10$dummy', // Dummy hash
                    role: 'User',
                    xpTotal: 1500,
                    level: 5
                }
            });
        }

        const seedData = [
            {
                content: 'Siapa yang bisa jelaskan kenapa "الكتابُ" berakhiran dhammah di kalimat ini? Apakah karena menjadi mubtada?',
                arabicText: 'الْكِتَابُ جَدِيدٌ',
                category: 'Grammar' as const,
            },
            {
                content: 'Mari belajar pola fi\'il madhi-mudhari\'-amr untuk kata نَصَرَ. Perhatikan perubahannya!',
                arabicText: 'نَصَرَ – يَنْصُرُ – اُنْصُرْ',
                category: 'Grammar' as const,
            },
            {
                content: 'Vocabulary hari ini: kata "ذَهَبَ" artinya pergi. Contoh penggunaannya dalam kalimat lengkap:',
                arabicText: 'ذَهَبَ الطَّالِبُ إِلَى الْمَدْرَسَةِ',
                category: 'Vocabulary' as const,
            },
            {
                content: 'Ayat pembuka Al-Fatihah sangat penting dipahami i\'rabnya. Mengapa "رَبِّ" majrur?',
                arabicText: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
                category: 'Pronunciation' as const,
            },
            {
                content: 'Tips belajar bahasa Arab: konsistensi lebih penting daripada durasi. 15 menit sehari lebih baik daripada 3 jam sekali seminggu. Apa tips belajar kalian?',
                arabicText: null,
                category: 'General' as const,
            },
        ];

        const createdPosts = [];
        for (const data of seedData) {
            const post = await prisma.communityPost.create({
                data: {
                    userId: testUser.id,
                    content: data.content,
                    arabicText: data.arabicText,
                    category: data.category,
                },
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            avatarUrl: true,
                            xpTotal: true,
                        },
                    },
                },
            });
            createdPosts.push({
                id: String(post.id),
                content: post.content,
                arabicText: post.arabicText,
                category: post.category,
                userName: post.user.name,
            });
        }

        return {
            created: createdPosts.length,
            posts: createdPosts
        };
    }
}

export const communityService = new CommunityService();

