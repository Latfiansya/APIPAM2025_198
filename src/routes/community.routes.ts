import { Router } from 'express';
import { communityController } from '../controllers/community.controller';
import { authMiddleware } from '../middlewares';

const router = Router();

/**
 * Community Routes
 * All routes require authentication except seed
 */

// POST /api/community/seed - Seed dummy posts (DEV ONLY - no auth)
router.post('/seed', (req, res) => communityController.seedPosts(req, res));

// GET /api/community/posts - Get all posts (with optional category filter)
router.get('/posts', authMiddleware, (req, res) => communityController.getPosts(req, res));

// POST /api/community/posts - Create a new post
router.post('/posts', authMiddleware, (req, res) => communityController.createPost(req, res));

// POST /api/community/posts/:id/like - Like/unlike a post
router.post('/posts/:id/like', authMiddleware, (req, res) => communityController.toggleLike(req, res));

// GET /api/community/posts/:id/comments - Get comments for a post
router.get('/posts/:id/comments', authMiddleware, (req, res) => communityController.getComments(req, res));

// POST /api/community/posts/:id/comment - Add a comment to a post
router.post('/posts/:id/comment', authMiddleware, (req, res) => communityController.addComment(req, res));

export default router;
