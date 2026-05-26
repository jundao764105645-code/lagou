import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Share2, Link, Check, Copy, X, Trophy, Medal, Sparkles, TrendingUp, Flame } from 'lucide-react';
import Card from '@/components/ui/Card';
import { mockPosts, leaderboard } from '@/data/community';

export default function Community() {
  const [activeTab, setActiveTab] = useState<'feed' | 'leaderboard'>('feed');
  const [posts, setPosts] = useState(mockPosts);
  const [sharePostId, setSharePostId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(p =>
      p.id === postId
        ? { ...p, likes: p.liked ? p.likes - 1 : p.likes + 1, liked: !p.liked }
        : p
    ));
  };

  const handleShare = (postId: string) => {
    setSharePostId(prev => prev === postId ? null : postId);
    setCopiedId(null);
  };

  const getShareUrl = (postId: string) => {
    return `${window.location.origin}/community?post=${postId}`;
  };

  const handleCopyLink = async (postId: string) => {
    try {
      await navigator.clipboard.writeText(getShareUrl(postId));
      setCopiedId(postId);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(postId);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">社区广场</h1>
        <p className="text-white/40 mt-1">与学习伙伴交流分享，共同进步</p>
      </div>

      <div className="flex gap-2 p-1 bg-white/[0.03] rounded-xl w-fit">
        {[
          { key: 'feed' as const, label: '学习动态', icon: Sparkles },
          { key: 'leaderboard' as const, label: '排行榜', icon: Trophy },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab.key
                ? 'bg-[#e94560] text-white shadow-lg shadow-[#e94560]/20'
                : 'text-white/40 hover:text-white/70'
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'feed' ? (
        <div className="space-y-4 max-w-2xl">
          {posts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Card>
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#e94560] to-[#0f9b8e] flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                    {post.userNickname.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-white">{post.userNickname}</span>
                      {post.type === 'achievement' && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] bg-[#f0a500]/20 text-[#f0a500]">成就</span>
                      )}
                      {post.type === 'checkin' && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] bg-[#0f9b8e]/20 text-[#0f9b8e]">打卡</span>
                      )}
                    </div>
                    <p className="text-xs text-white/20 mt-0.5">
                      {new Date(post.createdAt).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-white/80 leading-relaxed mb-3">{post.content}</p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {post.tags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 rounded-md text-[10px] bg-white/[0.04] text-white/30">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-6 pt-3 border-t border-white/[0.06]">
                  <button
                    onClick={() => handleLike(post.id)}
                    className="flex items-center gap-1.5 text-sm transition-colors"
                    style={{ color: post.liked ? '#e94560' : 'rgba(255,255,255,0.3)' }}
                  >
                    <Heart size={16} fill={post.liked ? '#e94560' : 'none'} />
                    <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-sm text-white/30 hover:text-white/50 transition-colors">
                    <MessageCircle size={16} />
                    <span>{post.comments}</span>
                  </button>
                  <div className="relative ml-auto">
                    <button
                      onClick={() => handleShare(post.id)}
                      className={`flex items-center gap-1.5 text-sm transition-colors ${
                        sharePostId === post.id ? 'text-[#e94560]' : 'text-white/30 hover:text-white/50'
                      }`}
                    >
                      <Share2 size={14} />
                    </button>

                    <AnimatePresence>
                      {sharePostId === post.id && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="absolute bottom-full right-0 mb-2 w-72 bg-[#1a1a2e] border border-white/[0.12] rounded-xl shadow-2xl shadow-black/40 z-20 overflow-hidden"
                        >
                          <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
                            <span className="text-sm font-medium text-white">分享这条动态</span>
                            <button
                              onClick={() => setSharePostId(null)}
                              className="text-white/30 hover:text-white/60 transition-colors"
                            >
                              <X size={14} />
                            </button>
                          </div>

                          <div className="p-4 space-y-3">
                            <div className="flex items-center gap-2 p-3 rounded-lg bg-white/[0.04] border border-white/[0.08]">
                              <Link size={14} className="text-[#0f9b8e] flex-shrink-0" />
                              <p className="text-xs text-white/50 truncate flex-1 select-all">
                                {getShareUrl(post.id)}
                              </p>
                            </div>

                            <button
                              onClick={() => handleCopyLink(post.id)}
                              className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                                copiedId === post.id
                                  ? 'bg-[#0f9b8e]/20 text-[#0f9b8e] border border-[#0f9b8e]/30'
                                  : 'bg-[#e94560] text-white hover:bg-[#d63850]'
                              }`}
                            >
                              {copiedId === post.id ? (
                                <>
                                  <Check size={14} />
                                  已复制链接
                                </>
                              ) : (
                                <>
                                  <Copy size={14} />
                                  复制分享链接
                                </>
                              )}
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="max-w-2xl space-y-6">
          <div className="flex justify-center gap-4">
            {leaderboard.slice(0, 3).map((entry, i) => {
              const medals = ['🥇', '🥈', '🥉'];
              const heights = ['h-36', 'h-28', 'h-24'];
              const bgColors = ['bg-[#f0a500]/10 border-[#f0a500]/20', 'bg-white/[0.04] border-white/[0.10]', 'bg-[#e94560]/5 border-[#e94560]/20'];
              return (
                <motion.div
                  key={entry.userId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                  className={`flex flex-col items-center ${i === 0 ? 'order-2' : i === 1 ? 'order-1' : 'order-3'}`}
                >
                  <span className="text-2xl mb-2">{medals[i]}</span>
                  <div className={`w-20 ${heights[i]} rounded-t-xl ${bgColors[i]} border border-b-0 flex flex-col items-center justify-center`}>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#e94560] to-[#0f9b8e] flex items-center justify-center text-white text-sm font-bold mb-1">
                      {entry.nickname.charAt(0)}
                    </div>
                    <span className="text-xs font-medium text-white truncate w-full text-center px-1">{entry.nickname}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <Card>
            <div className="space-y-3">
              {leaderboard.slice(3).map((entry) => (
                <div key={entry.userId} className="flex items-center gap-4 p-2 rounded-xl">
                  <span className="w-6 text-center text-sm font-bold text-white/30">{entry.rank}</span>
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#e94560]/30 to-[#0f9b8e]/30 flex items-center justify-center text-white text-xs font-bold">
                    {entry.nickname.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{entry.nickname}</p>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-white/30">
                    <span className="flex items-center gap-1"><Flame size={12} />{entry.streakDays}天</span>
                    <span className="flex items-center gap-1"><TrendingUp size={12} />{entry.xp} XP</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </motion.div>
  );
}