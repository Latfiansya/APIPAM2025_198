import prisma from '../../config/database';
import { Prisma } from '@prisma/client';
import {
    CreateMaterialRequest,
    UpdateMaterialRequest,
    MaterialResponse,
    toMaterialResponse,
} from '../../types/material.dto';

/**
 * Material Service - Handles CRUD operations for materials
 */
export const materialService = {
    /**
     * Get all materials with optional filtering
     */
    async findAll(query: { search?: string; category?: string }): Promise<{
        materials: MaterialResponse[];
        total: number;
    }> {
        const where: Prisma.MaterialWhereInput = {};

        // Search by title
        if (query.search) {
            where.title = {
                contains: query.search,
            };
        }

        // Filter by category
        if (query.category && query.category !== 'Semua') {
            where.category = query.category as any;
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
     * Get material by ID
     */
    async findById(id: number): Promise<MaterialResponse | null> {
        const material = await prisma.material.findUnique({
            where: { id },
        });

        if (!material) {
            return null;
        }

        return toMaterialResponse(material);
    },

    /**
     * Create new material
     */
    async create(data: CreateMaterialRequest): Promise<MaterialResponse> {
        const material = await prisma.material.create({
            data: {
                title: data.title,
                category: data.category,
                arabicContent: data.arabicContent || null,
                translation: data.translation || null,
                example: data.example || null,
            },
        });

        return toMaterialResponse(material);
    },

    /**
     * Update material by ID
     */
    async update(id: number, data: UpdateMaterialRequest): Promise<MaterialResponse | null> {
        // Check if material exists
        const existing = await prisma.material.findUnique({
            where: { id },
        });

        if (!existing) {
            return null;
        }

        const material = await prisma.material.update({
            where: { id },
            data: {
                title: data.title,
                category: data.category,
                arabicContent: data.arabicContent,
                translation: data.translation,
                example: data.example,
            },
        });

        return toMaterialResponse(material);
    },

    /**
     * Delete material by ID
     */
    async delete(id: number): Promise<boolean> {
        // Check if material exists
        const existing = await prisma.material.findUnique({
            where: { id },
        });

        if (!existing) {
            return false;
        }

        await prisma.material.delete({
            where: { id },
        });

        return true;
    },
};
