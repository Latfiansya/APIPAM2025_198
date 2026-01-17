/**
 * Material DTOs for CRUD operations
 */

// ========== REQUEST DTOs ==========

export interface CreateMaterialRequest {
    title: string;
    category: 'Nahwu' | 'Shorof' | 'Vocabulary' | 'Quranic';
    arabicContent?: string;
    translation?: string;
    example?: string;
}

export interface UpdateMaterialRequest {
    title?: string;
    category?: 'Nahwu' | 'Shorof' | 'Vocabulary' | 'Quranic';
    arabicContent?: string;
    translation?: string;
    example?: string;
}

// ========== RESPONSE DTOs ==========

export interface MaterialResponse {
    id: string;  // String untuk kompatibilitas dengan UI Android
    title: string;
    category: string;
    arabicContent: string | null;
    translation: string | null;
    example: string | null;
    date: string;  // Formatted date string for UI (e.g., "12 Okt 2023")
    createdAt: string;  // ISO date string
    updatedAt: string;  // ISO date string
}

export interface MaterialListResponse {
    materials: MaterialResponse[];
    total: number;
}

// ========== HELPER FUNCTIONS ==========

/**
 * Format date to Indonesian format for UI display
 */
function formatDateIndonesian(date: Date): string {
    const months = [
        'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
        'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'
    ];
    const day = date.getDate().toString().padStart(2, '0');
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
}

/**
 * Convert Prisma Material entity to MaterialResponse DTO
 * Maps INT id to String for Android UI compatibility
 */
export function toMaterialResponse(material: {
    id: number;
    title: string;
    category: string;
    arabicContent: string | null;
    translation: string | null;
    example: string | null;
    createdAt: Date;
    updatedAt: Date;
}): MaterialResponse {
    return {
        id: String(material.id),  // Convert INT to String for UI
        title: material.title,
        category: material.category,
        arabicContent: material.arabicContent,
        translation: material.translation,
        example: material.example,
        date: formatDateIndonesian(material.createdAt),  // Formatted for UI
        createdAt: material.createdAt.toISOString(),
        updatedAt: material.updatedAt.toISOString(),
    };
}
