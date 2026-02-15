# eceetap-backend

Backend for eceetap (Instagram clone)

## Features
- User authentication (register, login, profile)
- Post creation (image upload)
- Feed (all posts)
- Like/comment on posts
- Follow/unfollow users

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start MongoDB locally or set `MONGO_URI` in `.env` file.
3. Start server:
   ```bash
   npm run dev
   ```

## API Endpoints
- `POST /api/auth/register` — Register user
- `POST /api/auth/login` — Login user
- `GET /api/auth/profile/:id` — Get user profile
- `POST /api/posts` — Create post (image upload)
- `GET /api/posts/feed` — Get feed
- `POST /api/posts/:id/like` — Like post
- `POST /api/posts/:id/comment` — Comment on post
- `POST /api/users/:id/follow` — Follow user
- `POST /api/users/:id/unfollow` — Unfollow user

## Notes
- Images are stored in `/uploads` directory.
- JWT secret can be set with `JWT_SECRET` env variable.
