/**
 * User DTOs for Admin CRUD operations
 */

// ========== REQUEST DTOs ==========

export interface CreateUserRequest {
    name: string;
    email: string;
    password: string;
    role: 'Admin' | 'User';
}

export interface UpdateUserRequest {
    name?: string;
    email?: string;
    password?: string;  // Optional - only update if provided
    role?: 'Admin' | 'User';
}

// ========== RESPONSE DTOs ==========

export interface AdminUserResponse {
    id: string;  // String untuk kompatibilitas dengan UI Android
    name: string;
    email: string;
    role: string;
    avatarUrl: string | null;
    xpTotal: number;
    level: number;
    streakDays: number;
    createdAt: string;  // ISO date string
    updatedAt: string;  // ISO date string
}

export interface UserListResponse {
    users: AdminUserResponse[];
    total: number;
}

// ========== HELPER FUNCTIONS ==========

/**
 * Convert Prisma User entity to AdminUserResponse DTO
 * Maps INT id to String for Android UI compatibility
 */
export function toAdminUserResponse(user: {
    id: number;
    name: string;
    email: string;
    role: string;
    avatarUrl: string | null;
    xpTotal: number;
    level: number;
    streakDays: number;
    createdAt: Date;
    updatedAt: Date;
}): AdminUserResponse {
    return {
        id: String(user.id),  // Convert INT to String for UI
        name: user.name,
        email: user.email,
        role: user.role,
        avatarUrl: user.avatarUrl,
        xpTotal: user.xpTotal,
        level: user.level,
        streakDays: user.streakDays,
        createdAt: user.createdAt.toISOString(),
        updatedAt: user.updatedAt.toISOString(),
    };
}
