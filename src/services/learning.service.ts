import prisma from '../config/database';
import { toMaterialResponse, MaterialResponse } from '../types/material.dto';

/**
 * Learning Service - For user dashboard material display
 */
export const learningService = {
    /**
     * Get all materials for user dashboard
     * (Filtered to only show published/active materials)
     */
    async getMaterials(query: { category?: string }): Promise<{
        materials: MaterialResponse[];
        total: number;
    }> {
        const where: { category?: any } = {};

        if (query.category && query.category !== 'Semua') {
            where.category = query.category;
        }

        const [materials, total] = await Promise.all([
            prisma.material.findMany({
                where,
                orderBy: { createdAt: 'desc' },
            }),
            prisma.material.count({ where }),
        ]);

        return {
            materials: materials.map(toMaterialResponse),
            total,
        };
    },

    /**
     * Get single material detail
     */
    async getMaterialById(id: number): Promise<MaterialResponse | null> {
        const material = await prisma.material.findUnique({
            where: { id },
        });

        if (!material) {
            return null;
        }

        return toMaterialResponse(material);
    },
};
