import { Request, Response } from 'express';
import { communityService } from '../services/community.service';
import { successResponse, errorResponse, serverErrorResponse } from '../utils/response';

/**
 * Community Controller
 * Handles all community-related HTTP requests
 */
export class CommunityController {
    /**
     * Get all posts
     * GET /api/community/posts?category=Nahwu
     */
    async getPosts(req: Request, res: Response) {
        try {
            const { category } = req.query;
            // FIX: Use userId from JWT payload, not id
            const userId = (req as any).user?.userId;

            console.log('[Community] getPosts - userId:', userId, 'category:', category);

            const posts = await communityService.getPosts(
                category as string | undefined,
                userId
            );

            return successResponse(res, 'Posts retrieved successfully', {
                posts,
                total: posts.length,
            });
        } catch (error) {
            console.error('Get posts error:', error);
            return serverErrorResponse(res, error as Error);
        }
    }

    /**
     * Create a new post
     * POST /api/community/posts
     */
    async createPost(req: Request, res: Response) {
        try {
            // FIX: Use userId from JWT payload, not id
            const userId = (req as any).user?.userId;

            console.log('[Community] createPost - userId:', userId);
            console.log('[Community] createPost - body:', req.body);

            if (!userId) {
                console.error('[Community] createPost - No userId in token!');
                return errorResponse(res, 'Unauthorized - No user ID in token', 401);
            }

            const { content, arabicText, category } = req.body;

            if (!content || content.trim().length < 10) {
                console.log('[Community] createPost - Content too short:', content?.length);
                return errorResponse(res, 'Content must be at least 10 characters', 400);
            }

            console.log('[Community] createPost - Creating post...');
            const post = await communityService.createPost(
                userId,
                content.trim(),
                arabicText?.trim(),
                category
            );

            console.log('[Community] createPost - Success! Post ID:', post.id);
            return successResponse(res, 'Post created successfully', post, 201);
        } catch (error) {
            console.error('Create post error:', error);
            return serverErrorResponse(res, error as Error);
        }
    }

    /**
     * Like/unlike a post
     * POST /api/community/posts/:id/like
     */
    async toggleLike(req: Request, res: Response) {
        try {
            // FIX: Use userId from JWT payload, not id
            const userId = (req as any).user?.userId;
            if (!userId) {
                return errorResponse(res, 'Unauthorized', 401);
            }

            const postId = parseInt(req.params.id);
            if (isNaN(postId)) {
                return errorResponse(res, 'Invalid post ID', 400);
            }

            const result = await communityService.toggleLike(postId, userId);

            return successResponse(res, result.liked ? 'Post liked' : 'Post unliked', result);
        } catch (error) {
            console.error('Toggle like error:', error);
            return serverErrorResponse(res, error as Error);
        }
    }

    /**
     * Get comments for a post
     * GET /api/community/posts/:id/comments
     */
    async getComments(req: Request, res: Response) {
        try {
            const postId = parseInt(req.params.id);
            if (isNaN(postId)) {
                return errorResponse(res, 'Invalid post ID', 400);
            }

            const comments = await communityService.getComments(postId);

            return successResponse(res, 'Comments retrieved successfully', comments);
        } catch (error) {
            console.error('Get comments error:', error);
            return serverErrorResponse(res, error as Error);
        }
    }

    /**
     * Add a comment to a post
     * POST /api/community/posts/:id/comment
     */
    async addComment(req: Request, res: Response) {
        try {
            // FIX: Use userId from JWT payload, not id
            const userId = (req as any).user?.userId;
            if (!userId) {
                return errorResponse(res, 'Unauthorized', 401);
            }

            const postId = parseInt(req.params.id);
            if (isNaN(postId)) {
                return errorResponse(res, 'Invalid post ID', 400);
            }

            const { content } = req.body;
            if (!content || content.trim().length === 0) {
                return errorResponse(res, 'Comment content is required', 400);
            }

            const comment = await communityService.addComment(postId, userId, content.trim());

            return successResponse(res, 'Comment added successfully', comment, 201);
        } catch (error) {
            console.error('Add comment error:', error);
            return serverErrorResponse(res, error as Error);
        }
    }

    /**
     * Seed dummy posts for development
     * POST /api/community/seed
     */
    async seedPosts(req: Request, res: Response) {
        try {
            console.log('[Community] Seeding community posts...');
            const result = await communityService.seedPosts();
            return successResponse(res, 'Posts seeded successfully', result, 201);
        } catch (error) {
            console.error('Seed posts error:', error);
            return serverErrorResponse(res, error as Error);
        }
    }
}

export const communityController = new CommunityController();
