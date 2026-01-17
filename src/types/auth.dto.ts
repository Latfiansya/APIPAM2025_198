/**
 * Auth DTOs for Login and Register
 */

// ========== REQUEST DTOs ==========

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    name: string;
    email: string;
    password: string;
}

// ========== RESPONSE DTOs ==========

export interface UserResponse {
    id: string;  // String untuk kompatibilitas dengan UI Android
    name: string;
    email: string;
    role: string;
    avatarUrl: string | null;
    xpTotal: number;
    level: number;
    streakDays: number;
    createdAt: string;  // ISO date string
}

export interface AuthResponse {
    token: string;
    user: UserResponse;
}

// ========== HELPER FUNCTIONS ==========

/**
 * Convert Prisma User entity to UserResponse DTO
 * Maps INT id to String for Android UI compatibility
 */
export function toUserResponse(user: {
    id: number;
    name: string;
    email: string;
    role: string;
    avatarUrl: string | null;
    xpTotal: number;
    level: number;
    streakDays: number;
    createdAt: Date;
}): UserResponse {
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
    };
}
