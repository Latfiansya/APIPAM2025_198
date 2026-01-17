import prisma from '../config/database';
import { hashPassword, comparePassword } from '../utils/password';
import { generateToken, JwtPayload } from '../utils/jwt';
import { LoginRequest, RegisterRequest, toUserResponse, AuthResponse } from '../types/auth.dto';

/**
 * Auth Service - Handles authentication logic
 */
export const authService = {
    /**
     * Login user with email and password
     */
    async login(data: LoginRequest): Promise<AuthResponse | null> {
        // Find user by email
        const user = await prisma.user.findUnique({
            where: { email: data.email },
        });

        if (!user) {
            return null;
        }

        // Verify password
        const isPasswordValid = await comparePassword(data.password, user.password);
        if (!isPasswordValid) {
            return null;
        }

        // Generate JWT token
        const payload: JwtPayload = {
            userId: user.id,
            email: user.email,
            role: user.role,
        };
        const token = generateToken(payload);

        // Update last active date
        await prisma.user.update({
            where: { id: user.id },
            data: { lastActiveDate: new Date() },
        });

        return {
            token,
            user: toUserResponse(user),
        };
    },

    /**
     * Register new user
     */
    async register(data: RegisterRequest): Promise<AuthResponse | null> {
        // Check if email already exists
        const existingUser = await prisma.user.findUnique({
            where: { email: data.email },
        });

        if (existingUser) {
            return null;
        }

        // Hash password
        const hashedPassword = await hashPassword(data.password);

        // Create user
        const user = await prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                password: hashedPassword,
                role: 'User', // Default role
            },
        });

        // Generate JWT token
        const payload: JwtPayload = {
            userId: user.id,
            email: user.email,
            role: user.role,
        };
        const token = generateToken(payload);

        return {
            token,
            user: toUserResponse(user),
        };
    },

    /**
     * Get user by ID
     */
    async getUserById(userId: number) {
        const user = await prisma.user.findUnique({
            where: { id: userId },
        });

        if (!user) {
            return null;
        }

        return toUserResponse(user);
    },
};
