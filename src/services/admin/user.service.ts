import prisma from '../../config/database';
import { Prisma } from '@prisma/client';
import { hashPassword } from '../../utils/password';
import {
    CreateUserRequest,
    UpdateUserRequest,
    AdminUserResponse,
    toAdminUserResponse,
} from '../../types/user.dto';

/**
 * User Service - Handles CRUD operations for users (Admin)
 */
export const userService = {
    /**
     * Get all users with optional filtering
     */
    async findAll(query: { search?: string; role?: string }): Promise<{
        users: AdminUserResponse[];
        total: number;
    }> {
        const where: Prisma.UserWhereInput = {};

        // Search by name or email
        if (query.search) {
            where.OR = [
                { name: { contains: query.search } },
                { email: { contains: query.search } },
            ];
        }

        // Filter by role
        if (query.role && query.role !== 'Semua') {
            where.role = query.role as any;
        }

        const [users, total] = await Promise.all([
            prisma.user.findMany({
                where,
                orderBy: { createdAt: 'desc' },
            }),
            prisma.user.count({ where }),
        ]);

        return {
            users: users.map(toAdminUserResponse),
            total,
        };
    },

    /**
     * Get user by ID
     */
    async findById(id: number): Promise<AdminUserResponse | null> {
        const user = await prisma.user.findUnique({
            where: { id },
        });

        if (!user) {
            return null;
        }

        return toAdminUserResponse(user);
    },

    /**
     * Create new user
     */
    async create(data: CreateUserRequest): Promise<AdminUserResponse | null> {
        // Check if email already exists
        const existingUser = await prisma.user.findUnique({
            where: { email: data.email },
        });

        if (existingUser) {
            return null;
        }

        // Hash password
        const hashedPassword = await hashPassword(data.password);

        const user = await prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                password: hashedPassword,
                role: data.role,
            },
        });

        return toAdminUserResponse(user);
    },

    /**
     * Update user by ID
     */
    async update(id: number, data: UpdateUserRequest): Promise<AdminUserResponse | null> {
        // Check if user exists
        const existing = await prisma.user.findUnique({
            where: { id },
        });

        if (!existing) {
            return null;
        }

        // Check if email is being changed to an existing email
        if (data.email && data.email !== existing.email) {
            const emailExists = await prisma.user.findUnique({
                where: { email: data.email },
            });
            if (emailExists) {
                throw new Error('EMAIL_EXISTS');
            }
        }

        // Prepare update data
        const updateData: Prisma.UserUpdateInput = {
            name: data.name,
            email: data.email,
            role: data.role,
        };

        // Only hash password if provided
        if (data.password) {
            updateData.password = await hashPassword(data.password);
        }

        const user = await prisma.user.update({
            where: { id },
            data: updateData,
        });

        return toAdminUserResponse(user);
    },

    /**
     * Delete user by ID
     */
    async delete(id: number): Promise<boolean> {
        // Check if user exists
        const existing = await prisma.user.findUnique({
            where: { id },
        });

        if (!existing) {
            return false;
        }

        await prisma.user.delete({
            where: { id },
        });

        return true;
    },
};
