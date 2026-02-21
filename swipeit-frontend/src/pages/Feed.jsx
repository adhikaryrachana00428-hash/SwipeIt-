import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser } from "../services/authService";
import { getUserProfile } from "../services/userService";
import { getPosts, createPost, toggleLike, addComment } from "../services/feedService";
import Navbar from "../components/Navbar";

function formatTime(iso) {
  try {
    const d = new Date(iso);
    const now = new Date();
    const diff = (now - d) / 1000;
    if (diff < 60) return "Just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return d.toLocaleDateString();
  } catch (_) {
    return "";
  }
}

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [posting, setPosting] = useState(false);
  const [userName, setUserName] = useState("");
  const [currentUserId, setCurrentUserId] = useState(null);
  const [commentText, setCommentText] = useState({});
  const navigate = useNavigate();

  const loadPosts = useCallback(async () => {
    try {
      const list = await getPosts();
      setPosts(Array.isArray(list) ? list : []);
    } catch (e) {
      console.error(e);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function init() {
      const user = await getCurrentUser();
      if (!user?.uid) {
        navigate("/");
        return;
      }
      if (!cancelled) setCurrentUserId(user.uid);
      const profile = await getUserProfile(user.uid);
      if (!cancelled) setUserName(profile?.name || "Anonymous");
    }
    init();
    return () => { cancelled = true; };
  }, [navigate]);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const handlePost = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    const user = await getCurrentUser();
    if (!user?.uid) {
      navigate("/");
      return;
    }
    setPosting(true);
    try {
      await createPost(user.uid, userName, content);
      setContent("");
      await loadPosts();
    } catch (err) {
      console.error(err);
    } finally {
      setPosting(false);
    }
  };

  const handleLike = async (postId) => {
    if (!currentUserId) return;
    try {
      await toggleLike(postId, currentUserId);
      setPosts((prev) =>
        prev.map((p) => {
          if (p.id !== postId) return p;
          const likes = p.likes || [];
          const has = likes.includes(currentUserId);
          return {
            ...p,
            likes: has ? likes.filter((id) => id !== currentUserId) : [...likes, currentUserId],
          };
        })
      );
    } catch (e) {
      console.error(e);
    }
  };

  const handleComment = async (postId) => {
    const text = (commentText[postId] || "").trim();
    if (!text) return;
    const user = await getCurrentUser();
    if (!user?.uid) return;
    try {
      await addComment(postId, user.uid, userName, text);
      setCommentText((prev) => ({ ...prev, [postId]: "" }));
      await loadPosts();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F1728]">
      <Navbar />
      <div className="max-w-xl mx-auto px-4 py-6">
        <h1 className="text-xl font-bold text-white mb-4">Feed</h1>

        <form onSubmit={handlePost} className="mb-6">
          <div className="bg-[#1E293B] rounded-2xl border border-[#334155] p-4">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Share something with the community..."
              rows={3}
              className="w-full px-4 py-3 rounded-xl bg-[#0F1728] border border-[#334155] text-white placeholder-[#64748B] focus:ring-2 focus:ring-[#6366F1] focus:border-transparent resize-none"
            />
            <button
              type="submit"
              disabled={posting || !content.trim()}
              className="mt-3 w-full py-2.5 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white font-semibold disabled:opacity-50"
            >
              {posting ? "Posting…" : "Post"}
            </button>
          </div>
        </form>

        {loading ? (
          <p className="text-[#94A3B8] text-center py-8">Loading feed…</p>
        ) : posts.length === 0 ? (
          <p className="text-[#94A3B8] text-center py-8">No posts yet. Be the first!</p>
        ) : (
          <ul className="space-y-4">
            {posts.map((post) => {
              const likes = post.likes || [];
              const comments = post.comments || [];
              const hasLiked = currentUserId && likes.includes(currentUserId);
              return (
                <li
                  key={post.id}
                  className="bg-[#1E293B] rounded-2xl border border-[#334155] p-4"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold text-white">{post.userName || "Anonymous"}</span>
                    <span className="text-[#64748B] text-sm">{formatTime(post.createdAt)}</span>
                  </div>
                  <p className="text-[#F1F5F9] whitespace-pre-wrap mb-4">{post.content}</p>
                  <div className="flex gap-4 text-sm">
                    <button
                      type="button"
                      onClick={() => handleLike(post.id)}
                      className="flex items-center gap-1 text-[#94A3B8] hover:text-[#F43F5E]"
                    >
                      ♥ {likes.length}
                    </button>
                    <span className="text-[#94A3B8]">💬 {comments.length}</span>
                  </div>
                  {comments.length > 0 && (
                    <ul className="mt-3 space-y-2 border-t border-[#334155] pt-3">
                      {comments.slice(-5).map((c, i) => (
                        <li key={i} className="text-sm text-[#94A3B8]">
                          <span className="text-[#F1F5F9] font-medium">{c.userName}</span>: {c.text}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-3 flex gap-2">
                    <input
                      type="text"
                      value={commentText[post.id] || ""}
                      onChange={(e) =>
                        setCommentText((prev) => ({ ...prev, [post.id]: e.target.value }))
                      }
                      placeholder="Add a comment..."
                      className="flex-1 px-3 py-2 rounded-lg bg-[#0F1728] border border-[#334155] text-white text-sm placeholder-[#64748B] focus:ring-2 focus:ring-[#6366F1]"
                    />
                    <button
                      type="button"
                      onClick={() => handleComment(post.id)}
                      className="px-3 py-2 rounded-lg bg-[#6366F1] text-white text-sm font-medium"
                    >
                      Reply
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
