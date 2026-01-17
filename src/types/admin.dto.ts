/**
 * Admin Dashboard DTOs
 */

export interface AdminStatsResponse {
    totalMaterials: number;
    totalUsers: number;
    totalAdmins: number;
    activeSessions: number;
    materialsByCategory: {
        nahwu: number;
        shorof: number;
        vocabulary: number;
        quranic: number;
    };
}

export interface ActivityItem {
    id: string;
    type: 'user_joined' | 'material_created' | 'material_updated';
    title: string;
    description: string;
    timeAgo: string;
    createdAt: string;
}

export interface RecentActivitiesResponse {
    activities: ActivityItem[];
}
