import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

// --- Types ---
interface Post {
  id: number;
  author: string;
  avatar: string;
  handle: string;
  time: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  shares: number;
  liked: boolean;
}

// --- Sample Data ---
const INITIAL_POSTS: Post[] = [
  {
    id: 1,
    author: "Mia Thornton",
    avatar: "https://i.pravatar.cc/150?img=47",
    handle: "@mia.thornton",
    time: "2 hours ago",
    content:
      "Just got back from the most incredible hike in the Dolomites 🏔️ The views were absolutely breathtaking — worth every step. Already planning the next trip!",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    likes: 214,
    comments: 38,
    shares: 12,
    liked: false,
  },
  {
    id: 2,
    author: "Dev Patel",
    avatar: "https://i.pravatar.cc/150?img=12",
    handle: "@devpatel.codes",
    time: "5 hours ago",
    content:
      "Hot take: Bun is genuinely changing how I think about JS tooling. Build times that used to take 40s now take under 2s. I'm not going back. 🚀 #webdev #bunjs",
    likes: 892,
    comments: 104,
    shares: 67,
    liked: true,
  },
  {
    id: 3,
    author: "Sophia Weir",
    avatar: "https://i.pravatar.cc/150?img=32",
    handle: "@sophiaweir",
    time: "Yesterday at 9:41 PM",
    content:
      "Made my grandmother's lasagna recipe for the first time entirely from scratch — fresh pasta, béchamel, everything. It took 4 hours and tasted like a Sunday in Tuscany 🍝❤️",
    image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=800&q=80",
    likes: 1043,
    comments: 76,
    shares: 29,
    liked: false,
  },
];

// --- Icons ---
const ThumbsUpIcon = ({ filled }: { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z" />
    <path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
  </svg>
);

const CommentIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

const ShareIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
  </svg>
);

const DotsIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/>
  </svg>
);

// --- PostCard Component ---
function PostCard({ post }: { post: Post }) {
  const [liked, setLiked] = useState(post.liked);
  const [likeCount, setLikeCount] = useState(post.likes);

  const handleLike = () => {
    setLiked((prev) => !prev);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
  };

  return (
    <div className="post-card">
      {/* Header */}
      <div className="post-header">
        <img src={post.avatar} alt={post.author} className="avatar" />
        <div className="post-meta">
          <span className="author-name">{post.author}</span>
          <span className="post-time">{post.time}</span>
        </div>
        <button className="dots-btn" aria-label="More options">
          <DotsIcon />
        </button>
      </div>

      {/* Content */}
      <p className="post-content">{post.content}</p>

      {/* Optional Image */}
      {post.image && (
        <div className="post-image-wrap">
          <img src={post.image} alt="Post attachment" className="post-image" />
        </div>
      )}

      {/* Stats Row */}
      <div className="stats-row">
        <span className="stat-item">
          <span className="like-bubble">👍</span>
          {likeCount.toLocaleString()}
        </span>
        <span className="stat-right">
          {post.comments} comments · {post.shares} shares
        </span>
      </div>

      {/* Divider */}
      <div className="divider" />

      {/* Action Buttons */}
      <div className="action-row">
        <button
          className={`action-btn${liked ? " liked" : ""}`}
          onClick={handleLike}
          aria-label="Like"
        >
          <ThumbsUpIcon filled={liked} />
          <span>Like</span>
        </button>
        <button className="action-btn" aria-label="Comment">
          <CommentIcon />
          <span>Comment</span>
        </button>
        <button className="action-btn" aria-label="Share">
          <ShareIcon />
          <span>Share</span>
        </button>
      </div>
    </div>
  );
}

// --- Main Page ---
export function Posts() {
  const [posts] = useState<Post[]>(INITIAL_POSTS);

  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .feed-wrapper {
          min-height: 100vh;
          background: #f0f2f5;
          padding: 24px 16px 48px;
          display: flex;
          flex-direction: column;
          align-items: center;
          font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
        }

        .feed-title {
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #65676b;
          margin-bottom: 18px;
          align-self: flex-start;
          max-width: 560px;
          width: 100%;
        }

        .post-card {
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.10), 0 1px 2px rgba(0,0,0,0.06);
          width: 100%;
          max-width: 560px;
          margin-bottom: 16px;
          overflow: hidden;
          transition: box-shadow 0.2s ease;
        }
        .post-card:hover {
          box-shadow: 0 4px 16px rgba(0,0,0,0.12);
        }

        /* Header */
        .post-header {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px 16px 10px;
        }
        .avatar {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          object-fit: cover;
          flex-shrink: 0;
          border: 2px solid #e4e6ea;
        }
        .post-meta {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1px;
        }
        .author-name {
          font-size: 15px;
          font-weight: 700;
          color: #050505;
          line-height: 1.2;
        }
        .post-time {
          font-size: 12px;
          color: #65676b;
        }
        .dots-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: #65676b;
          padding: 6px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.15s;
        }
        .dots-btn:hover { background: #f0f2f5; }

        /* Content */
        .post-content {
          font-size: 15px;
          color: #050505;
          line-height: 1.55;
          padding: 2px 16px 14px;
        }

        /* Image */
        .post-image-wrap {
          width: 100%;
          max-height: 340px;
          overflow: hidden;
          background: #f0f2f5;
        }
        .post-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.3s ease;
        }
        .post-card:hover .post-image {
          transform: scale(1.015);
        }

        /* Stats */
        .stats-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 16px;
          font-size: 13px;
          color: #65676b;
        }
        .stat-item {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .like-bubble {
          font-size: 15px;
          line-height: 1;
        }
        .stat-right { color: #65676b; }

        /* Divider */
        .divider {
          height: 1px;
          background: #e4e6ea;
          margin: 0 16px;
        }

        /* Actions */
        .action-row {
          display: flex;
          padding: 4px 8px;
          gap: 2px;
        }
        .action-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px 4px;
          border-radius: 8px;
          color: #65676b;
          font-size: 14px;
          font-weight: 600;
          font-family: inherit;
          transition: background 0.15s, color 0.15s;
        }
        .action-btn:hover { background: #f0f2f5; color: #050505; }
        .action-btn.liked { color: #1877f2; }
        .action-btn.liked:hover { background: #e7f0fd; }
      `}</style>

      <div className="feed-wrapper">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </>
  );
}

export default Posts;