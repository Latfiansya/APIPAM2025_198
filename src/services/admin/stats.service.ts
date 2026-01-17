import prisma from '../../config/database';
import { AdminStatsResponse, ActivityItem, RecentActivitiesResponse } from '../../types/admin.dto';

/**
 * Admin Stats Service - Dashboard statistics
 */
export const adminStatsService = {
    /**
     * Get dashboard statistics
     */
    async getStats(): Promise<AdminStatsResponse> {
        // Get total counts
        const [totalMaterials, totalUsers, totalAdmins, materialsByCategory] = await Promise.all([
            prisma.material.count(),
            prisma.user.count(),
            prisma.user.count({ where: { role: 'Admin' } }),
            prisma.material.groupBy({
                by: ['category'],
                _count: true,
            }),
        ]);

        // Map category counts
        const categoryMap: Record<string, number> = {
            Nahwu: 0,
            Shorof: 0,
            Vocabulary: 0,
            Quranic: 0,
        };

        materialsByCategory.forEach((item) => {
            categoryMap[item.category] = item._count;
        });

        // Mock active sessions (in real app, this would come from a session store)
        const activeSessions = Math.floor(Math.random() * 500) + 100;

        return {
            totalMaterials,
            totalUsers,
            totalAdmins,
            activeSessions,
            materialsByCategory: {
                nahwu: categoryMap.Nahwu,
                shorof: categoryMap.Shorof,
                vocabulary: categoryMap.Vocabulary,
                quranic: categoryMap.Quranic,
            },
        };
    },

    /**
     * Get recent activities
     */
    async getRecentActivities(): Promise<RecentActivitiesResponse> {
        // Get recent users
        const recentUsers = await prisma.user.findMany({
            take: 3,
            orderBy: { createdAt: 'desc' },
            select: { id: true, name: true, createdAt: true },
        });

        // Get recent materials
        const recentMaterials = await prisma.material.findMany({
            take: 3,
            orderBy: { updatedAt: 'desc' },
            select: { id: true, title: true, updatedAt: true, createdAt: true },
        });

        // Combine and format activities
        const activities: ActivityItem[] = [];

        recentUsers.forEach((user) => {
            activities.push({
                id: `user_${user.id}`,
                type: 'user_joined',
                title: 'User Baru Bergabung',
                description: user.name,
                timeAgo: getTimeAgo(user.createdAt),
                createdAt: user.createdAt.toISOString(),
            });
        });

        recentMaterials.forEach((material) => {
            const isNew = material.createdAt.getTime() === material.updatedAt.getTime();
            activities.push({
                id: `material_${material.id}`,
                type: isNew ? 'material_created' : 'material_updated',
                title: isNew ? 'Materi Baru Ditambahkan' : `Materi "${material.title}" Diupdate`,
                description: material.title,
                timeAgo: getTimeAgo(material.updatedAt),
                createdAt: material.updatedAt.toISOString(),
            });
        });

        // Sort by date descending and take top 5
        activities.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

        return {
            activities: activities.slice(0, 5),
        };
    },
};

/**
 * Helper function to format time ago
 */
function getTimeAgo(date: Date): string {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'baru saja';
    if (diffMins < 60) return `${diffMins} menit yang lalu`;
    if (diffHours < 24) return `${diffHours} jam yang lalu`;
    if (diffDays < 7) return `${diffDays} hari yang lalu`;
    return date.toLocaleDateString('id-ID');
}
