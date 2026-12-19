import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Camera,
  Send,
  Heart,
  MessageCircle,
  Bookmark,
  MoreHorizontal,
  Crown,
  Star,
  ChevronLeft,
  Fish,
  Image as ImageIcon,
  HelpCircle,
  PenSquare,
  Flag,
  X,
} from 'lucide-react';
import {
  collection,
  query,
  orderBy,
  limit,
  getDocs,
  addDoc,
  doc,
  writeBatch,
  increment,
  serverTimestamp,
  Timestamp,
  getDoc,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { AmphitriteBackdrop } from '../components/AmphitriteBackdrop';
import { TopNav } from '../components/TopNav';
import { SiteFooterLinks } from '../components/SiteFooterLinks';
import { INITIAL_BLOG_POSTS, LATEST_TOPICS, LocalBlogPost } from '../data/blogSeedData';

type FilterTab = 'all' | 'photo' | 'question';

export function BlogPage() {
  const { user, profile, toggleSavedPost } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [posts, setPosts] = useState<LocalBlogPost[]>(INITIAL_BLOG_POSTS);
  const [likedPostIds, setLikedPostIds] = useState<string[]>([]);
  const [openCommentsPostId, setOpenCommentsPostId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');
  const [reportModalPost, setReportModalPost] = useState<LocalBlogPost | null>(null);
  const [reportReason, setReportReason] = useState('');
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);

  // Composer state
  const [newContent, setNewContent] = useState('');
  const [newCategory, setNewCategory] = useState<'question' | 'photo' | 'experience'>('question');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Load Firestore posts merged with the 3 exact reference seed posts
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const q = query(
          collection(db, 'blogPosts'),
          orderBy('createdAt', 'desc'),
          limit(25)
        );
        const snap = await getDocs(q);
        if (!active) return;
        const remote: LocalBlogPost[] = snap.docs.map((d) => {
          const data = d.data();
          const createdDate =
            data.createdAt instanceof Timestamp
              ? data.createdAt.toDate().toLocaleDateString('fa-IR')
              : 'همین الان';
          return {
            id: d.id,
            authorId: String(data.authorId || ''),
            authorName: String(data.authorName || 'کاربر'),
            authorAvatar: String(data.authorAvatar || '/amphitrite/assets/extracted/avatar-bluedream.jpg'),
            authorVerified: false,
            timeAgoFa: createdDate,
            category: (data.category as 'question' | 'photo' | 'experience') || 'photo',
            content: String(data.content || ''),
            imageUrl: data.imageUrl ? String(data.imageUrl) : undefined,
            likesCount: Number(data.likesCount || 0),
            commentsCount: Number(data.commentsCount || 0),
            comments: [],
          };
        });
        setPosts([...remote, ...INITIAL_BLOG_POSTS]);
      } catch (err) {
        console.error('Could not load remote blog posts:', err);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setFeedback({ type: 'err', text: 'حجم تصویر نباید بیشتر از ۱۰ مگابایت باشد.' });
      return;
    }
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setFeedback(null);
  };

  const requireLoginPrompt = () => {
    setFeedback({
      type: 'err',
      text: 'برای انتشار پست، لایک و ثبت نظر لطفاً ابتدا وارد حساب کاربری خود شوید.',
    });
  };

  const handlePublishPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      requireLoginPrompt();
      navigate('/register');
      return;
    }
    const cleanText = newContent.trim();
    if (cleanText.length < 2) {
      setFeedback({ type: 'err', text: 'لطفاً متن پست خود را بنویسید.' });
      return;
    }

    setSubmitting(true);
    setFeedback(null);
    try {
      let imageUrl = '';
      if (selectedFile) {
        try {
          const safeName = `${Date.now()}-${selectedFile.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
          const stRef = ref(storage, `blogPosts/${user.uid}/${safeName}`);
          await uploadBytes(stRef, selectedFile);
          imageUrl = await getDownloadURL(stRef);
        } catch (uploadErr) {
          console.error('Storage upload error:', uploadErr);
          setFeedback({
            type: 'err',
            text: 'آپلود تصویر در Firebase Storage انجام نشد (ممکن است Storage هنوز فعال نباشد). پست بدون تصویر منتشر می‌شود.',
          });
        }
      }

      const authorName = (profile?.displayName || user.displayName || 'کاربر Amphitrite').slice(0, 80);
      const authorAvatar = (profile?.photoURL || '/amphitrite/assets/extracted/avatar-bluedream.jpg').slice(0, 500);

      const docRef = await addDoc(collection(db, 'blogPosts'), {
        authorId: user.uid,
        authorName,
        authorAvatar,
        category: newCategory,
        content: cleanText.slice(0, 2000),
        ...(imageUrl ? { imageUrl } : {}),
        likesCount: 0,
        commentsCount: 0,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      const created: LocalBlogPost = {
        id: docRef.id,
        authorId: user.uid,
        authorName,
        authorAvatar,
        authorVerified: false,
        timeAgoFa: 'لحظاتی پیش',
        category: newCategory,
        content: cleanText,
        imageUrl: imageUrl || undefined,
        likesCount: 0,
        commentsCount: 0,
        comments: [],
      };
      setPosts((prev) => [created, ...prev]);
      setNewContent('');
      setSelectedFile(null);
      setPreviewUrl(null);
      setFeedback({ type: 'ok', text: 'پست شما با موفقیت در ماهی وبلاگ منتشر شد!' });
    } catch (err) {
      console.error('Publish failed:', err);
      setFeedback({ type: 'err', text: 'در انتشار پست خطایی رخ داد. لطفاً دوباره تلاش کنید.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleLike = async (post: LocalBlogPost) => {
    if (!user) {
      requireLoginPrompt();
      return;
    }
    const alreadyLiked = likedPostIds.includes(post.id);
    setLikedPostIds((prev) =>
      alreadyLiked ? prev.filter((id) => id !== post.id) : [...prev, post.id]
    );
    setPosts((prev) =>
      prev.map((p) =>
        p.id === post.id
          ? { ...p, likesCount: Math.max(0, p.likesCount + (alreadyLiked ? -1 : 1)) }
          : p
      )
    );

    if (post.isReferenceSeed) return;
    try {
      const batch = writeBatch(db);
      const likeRef = doc(db, 'blogPosts', post.id, 'likes', user.uid);
      const postRef = doc(db, 'blogPosts', post.id);
      const snap = await getDoc(likeRef);
      if (snap.exists()) {
        batch.delete(likeRef);
        batch.update(postRef, { likesCount: increment(-1), updatedAt: serverTimestamp() });
      } else {
        batch.set(likeRef, { userId: user.uid, createdAt: serverTimestamp() });
        batch.update(postRef, { likesCount: increment(1), updatedAt: serverTimestamp() });
      }
      await batch.commit();
    } catch (err) {
      console.error('Like sync error:', err);
    }
  };

  const handleLoadComments = async (post: LocalBlogPost) => {
    if (openCommentsPostId === post.id) {
      setOpenCommentsPostId(null);
      return;
    }
    setOpenCommentsPostId(post.id);
    if (post.isReferenceSeed) return;
    try {
      const q = query(
        collection(db, 'blogPosts', post.id, 'comments'),
        orderBy('createdAt', 'desc'),
        limit(30)
      );
      const snap = await getDocs(q);
      const loaded = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          authorName: String(data.authorName || 'کاربر'),
          authorAvatar: String(data.authorAvatar || '/amphitrite/assets/extracted/avatar-bluedream.jpg'),
          text: String(data.text || ''),
          timeAgoFa:
            data.createdAt instanceof Timestamp
              ? data.createdAt.toDate().toLocaleDateString('fa-IR')
              : 'اخیراً',
        };
      });
      setPosts((prev) => prev.map((p) => (p.id === post.id ? { ...p, comments: loaded } : p)));
    } catch (err) {
      console.error('Load comments failed:', err);
    }
  };

  const handleAddComment = async (post: LocalBlogPost) => {
    if (!user) {
      requireLoginPrompt();
      return;
    }
    const text = commentText.trim();
    if (!text) return;

    const authorName = (profile?.displayName || user.displayName || 'کاربر').slice(0, 80);
    const authorAvatar = (profile?.photoURL || '/amphitrite/assets/extracted/avatar-bluedream.jpg').slice(0, 500);
    const localComment = {
      id: `local-${Date.now()}`,
      authorName,
      authorAvatar,
      text,
      timeAgoFa: 'همین الان',
    };

    setPosts((prev) =>
      prev.map((p) =>
        p.id === post.id
          ? {
              ...p,
              commentsCount: p.commentsCount + 1,
              comments: [localComment, ...p.comments],
            }
          : p
      )
    );
    setCommentText('');

    if (post.isReferenceSeed) return;
    try {
      const batch = writeBatch(db);
      const commentRef = doc(collection(db, 'blogPosts', post.id, 'comments'));
      batch.set(commentRef, {
        postId: post.id,
        authorId: user.uid,
        authorName,
        authorAvatar,
        text: text.slice(0, 800),
        createdAt: serverTimestamp(),
      });
      batch.update(doc(db, 'blogPosts', post.id), {
        commentsCount: increment(1),
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
    } catch (err) {
      console.error('Add comment failed:', err);
    }
  };

  const handleSubmitReport = async () => {
    if (!user || !reportModalPost || reportReason.trim().length < 3) {
      setFeedback({ type: 'err', text: 'برای گزارش محتوا وارد حساب شوید و دلیل را بنویسید.' });
      return;
    }
    try {
      if (!reportModalPost.isReferenceSeed) {
        await addDoc(collection(db, 'reports'), {
          postId: reportModalPost.id,
          reporterId: user.uid,
          reason: reportReason.trim().slice(0, 500),
          createdAt: serverTimestamp(),
        });
      }
      setFeedback({ type: 'ok', text: 'گزارش شما ثبت شد و توسط پشتیبانی بررسی خواهد شد.' });
      setReportModalPost(null);
      setReportReason('');
    } catch (err) {
      console.error('Report failed:', err);
      setFeedback({ type: 'err', text: 'ثبت گزارش انجام نشد.' });
    }
  };

  const filteredPosts = posts.filter((p) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'photo') return Boolean(p.imageUrl);
    if (activeTab === 'question') return p.category === 'question';
    return true;
  });

  return (
    <AmphitriteBackdrop>
      <TopNav />

      <main className="flex-1 w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-2 pb-10">
        {/* Hero Split matching 2_fde0d517.png */}
        <section
          dir="ltr"
          className="grid grid-cols-1 lg:grid-cols-12 items-center gap-5 mb-6"
        >
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[490px] aspect-[514/224]">
              <div
                aria-hidden="true"
                className="absolute -inset-2 border-[1.5px] border-[#1D3251]/65 amp-hero-blob-outline pointer-events-none"
              />
              <div className="w-full h-full overflow-hidden amp-hero-blob border border-[#1D3251]/35 shadow-md">
                <img
                  src="/amphitrite/assets/extracted/hero-clownfish.jpg"
                  alt="ماهی وبلاگ Amphitrite"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div
            dir="rtl"
            className="lg:col-span-5 flex flex-col items-center text-center"
          >
            <h1 className="amp-font-display text-[#1D3251] text-[48px] sm:text-[58px] leading-[1.08]">
              ماهی وبلاگ
            </h1>
            <p className="text-[#1D3251] text-base sm:text-[20px] font-medium mt-1">
              عکس بگذار، تجربه‌ات را به اشتراک بگذار، سوال بپرس!
            </p>
            <div className="amp-divider-wave w-[210px] sm:w-[250px] mt-2" />
          </div>

          <div className="hidden lg:flex lg:col-span-2 justify-end">
            <img
              src="/amphitrite/assets/extracted/blog-doodle-notebook.png"
              alt="دفترچه یادداشت ماهی وبلاگ"
              className="w-[128px] h-auto object-contain drop-shadow-sm"
            />
          </div>
        </section>

        {feedback && (
          <div
            dir="rtl"
            className={`mb-4 px-4 py-2.5 rounded-2xl text-sm font-semibold border flex items-center justify-between ${
              feedback.type === 'ok'
                ? 'bg-[#E1F3E6] text-[#1A5932] border-[#1A5932]/30'
                : 'bg-[#FBE2DD] text-[#8E110F] border-[#8E110F]/30'
            }`}
          >
            <span>{feedback.text}</span>
            <button type="button" onClick={() => setFeedback(null)} className="cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Exact Two-Column Layout from 2_fde0d517.png */}
        <div dir="ltr" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN (~32%): New Post Composer + Latest Topics */}
          <div className="lg:col-span-4 space-y-6 order-2 lg:order-1">
            {/* New Post Card */}
            <form
              dir="rtl"
              onSubmit={handlePublishPost}
              className="relative amp-card-border rounded-[28px] p-4 sm:p-5 pt-9 shadow-sm"
            >
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 bg-[#1D3251] text-[#FCEED4] px-6 py-2 rounded-full font-bold text-base shadow-md whitespace-nowrap">
                <PenSquare className="w-4 h-4" />
                <span>ثبت پست جدید</span>
              </div>

              {/* Photo Upload Dropzone */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full min-h-[126px] rounded-2xl border-2 border-dashed border-[#6F808B] bg-[#FDF4E4]/70 flex flex-col items-center justify-center p-3 hover:border-[#982522] transition-colors cursor-pointer overflow-hidden"
              >
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt="پیش‌نمایش عکس"
                    className="w-full h-[140px] object-cover rounded-xl"
                  />
                ) : (
                  <>
                    <Camera className="w-9 h-9 text-[#1D3251] mb-1.5" />
                    <span className="text-sm font-bold text-[#1D3251]">
                      عکس خود را اینجا بکشید یا انتخاب کنید
                    </span>
                    <span className="text-xs text-[#355D82] mt-0.5">(حداکثر حجم: ۱۰ مگابایت)</span>
                  </>
                )}
              </button>

              {/* Textarea */}
              <textarea
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                rows={4}
                placeholder="متن خود را اینجا بنویسید..."
                aria-label="متن پست جدید"
                className="w-full mt-3 rounded-2xl border border-[#6F808B] bg-[#FDF8EF] p-3 text-sm text-[#1D3251] placeholder:text-[#7B6B5F] focus:outline-none focus:border-[#982522] resize-none"
              />

              {/* Category Select */}
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as 'question' | 'photo' | 'experience')}
                aria-label="نوع پست"
                className="w-full mt-3 h-[42px] rounded-full border border-[#6F808B] bg-[#FDF8EF] px-4 text-sm font-semibold text-[#1D3251] focus:outline-none focus:border-[#982522]"
              >
                <option value="question">سوال دارم</option>
                <option value="photo">عکس آکواریوم و ماهی</option>
                <option value="experience">تجربه شخصی</option>
              </select>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full mt-3 h-[46px] rounded-full bg-[#982522] text-[#FCEED4] font-bold text-base flex items-center justify-center gap-2 hover:bg-[#7A1B18] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'در حال ارسال...' : 'ارسال پست'}</span>
              </button>
            </form>

            {/* Latest Topics Card */}
            <div dir="rtl" className="amp-card-border rounded-[28px] p-5 shadow-sm">
              <h2 className="flex items-center justify-center gap-2 text-[#1D3251] font-extrabold text-[19px] mb-3 pb-2 border-b border-[#6F808B]/30">
                <Star className="w-5 h-5 fill-[#1D3251] text-[#1D3251]" />
                <span>جدیدترین موضوعات</span>
              </h2>
              <ul className="space-y-3">
                {LATEST_TOPICS.map((topic) => (
                  <li key={topic.id}>
                    <Link
                      to={topic.targetPath}
                      className="flex items-center justify-between gap-3 p-2 rounded-2xl hover:bg-[#FFE4BD] transition-colors group"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <img
                          src={topic.image}
                          alt={topic.title}
                          className="w-10 h-10 rounded-full object-cover border border-[#1D3251]/30 shrink-0"
                        />
                        <span className="text-sm font-bold text-[#1D3251] truncate group-hover:text-[#982522]">
                          {topic.title}
                        </span>
                      </span>
                      <ChevronLeft className="w-4 h-4 text-[#1D3251] shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT COLUMN (~68%): Filter Tabs + Stacked Post Cards */}
          <div className="lg:col-span-8 space-y-5 order-1 lg:order-2">
            {/* Filter Segmented Control Pill matching reference */}
            <div
              dir="rtl"
              role="tablist"
              aria-label="فیلتر پست‌ها"
              className="grid grid-cols-3 rounded-full border-[1.5px] border-[#6F808B] bg-[#FDF4E4]/75 p-1 max-w-[680px] mx-auto"
            >
              {[
                { key: 'all' as FilterTab, label: 'همه پست‌ها', icon: Fish },
                { key: 'photo' as FilterTab, label: 'عکس‌ها', icon: ImageIcon },
                { key: 'question' as FilterTab, label: 'سوالات', icon: HelpCircle },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.key)}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-full text-sm sm:text-base font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#1D3251] text-[#FCEED4]'
                        : 'text-[#1D3251] hover:text-[#982522]'
                    }`}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Post Cards */}
            <div className="space-y-4">
              {filteredPosts.map((post) => {
                const isLiked = likedPostIds.includes(post.id);
                const isSaved = profile?.savedPostIds.includes(post.id) || false;
                return (
                  <article
                    key={post.id}
                    className="amp-card-border rounded-[26px] p-3.5 sm:p-4 shadow-sm"
                  >
                    <div
                      dir="ltr"
                      className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                    >
                      {/* Post Photo on Left */}
                      {post.imageUrl && (
                        <div className="md:col-span-6 overflow-hidden rounded-2xl border border-[#1D3251]/20">
                          <img
                            src={post.imageUrl}
                            alt={`تصویر پست ${post.authorName}`}
                            className="w-full h-[180px] sm:h-[195px] object-cover"
                          />
                        </div>
                      )}

                      {/* Post Author + Copy + Actions on Right */}
                      <div
                        dir="rtl"
                        className={`${post.imageUrl ? 'md:col-span-6' : 'md:col-span-12'} flex flex-col justify-between h-full px-1`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <img
                                src={post.authorAvatar}
                                alt={post.authorName}
                                className="w-12 h-12 rounded-full object-cover border-2 border-[#355D82]/50 shrink-0"
                              />
                              <div>
                                <p className="flex items-center gap-1 font-extrabold text-[#1D3251] text-base">
                                  <span dir="ltr">{post.authorName}</span>
                                  {post.authorVerified && (
                                    <Crown className="w-4 h-4 fill-[#F4B400] text-[#D19300]" />
                                  )}
                                </p>
                                <p className="text-xs text-[#355D82]">{post.timeAgoFa}</p>
                              </div>
                            </div>

                            <div className="relative">
                              <button
                                type="button"
                                aria-label="گزینه‌های پست"
                                onClick={() => setMenuOpenId(menuOpenId === post.id ? null : post.id)}
                                className="p-1.5 text-[#1D3251]/70 hover:text-[#1D3251] cursor-pointer"
                              >
                                <MoreHorizontal className="w-5 h-5" />
                              </button>
                              {menuOpenId === post.id && (
                                <div className="absolute left-0 top-full mt-1 w-44 bg-[#FCEED4] border border-[#6F808B] rounded-xl shadow-lg py-1 z-20">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setMenuOpenId(null);
                                      if (!user) return requireLoginPrompt();
                                      void toggleSavedPost(post.id);
                                    }}
                                    className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[#1D3251] hover:bg-[#FFE4BD] cursor-pointer"
                                  >
                                    <Bookmark className="w-3.5 h-3.5" />
                                    <span>{isSaved ? 'حذف از ذخیره‌شده‌ها' : 'ذخیره پست'}</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setMenuOpenId(null);
                                      setReportModalPost(post);
                                    }}
                                    className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[#982522] hover:bg-[#FBE2DD] cursor-pointer"
                                  >
                                    <Flag className="w-3.5 h-3.5" />
                                    <span>گزارش محتوا</span>
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>

                          <p className="mt-3 text-sm sm:text-[15px] text-[#1D3251] font-medium leading-relaxed whitespace-pre-line">
                            {post.content}
                          </p>
                        </div>

                        {/* Likes, Comments, Save row */}
                        <div className="mt-4 flex items-center justify-start gap-5 text-sm font-bold text-[#1D3251]">
                          <button
                            type="button"
                            onClick={() => handleToggleLike(post)}
                            className={`flex items-center gap-1.5 transition-colors cursor-pointer tabular-nums ${
                              isLiked ? 'text-[#C22B27]' : 'text-[#1D3251] hover:text-[#982522]'
                            }`}
                          >
                            <Heart className={`w-4 h-4 ${isLiked ? 'fill-[#C22B27]' : 'fill-[#C22B27]/85 text-[#C22B27]'}`} />
                            <span>{post.likesCount.toLocaleString('fa-IR')}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleLoadComments(post)}
                            className="flex items-center gap-1.5 text-[#1D3251] hover:text-[#982522] transition-colors cursor-pointer tabular-nums"
                          >
                            <MessageCircle className="w-4 h-4" />
                            <span>{post.commentsCount.toLocaleString('fa-IR')}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (!user) return requireLoginPrompt();
                              void toggleSavedPost(post.id);
                            }}
                            aria-label="ذخیره پست"
                            className={`flex items-center gap-1 mr-auto cursor-pointer ${
                              isSaved ? 'text-[#982522]' : 'text-[#1D3251]/60 hover:text-[#1D3251]'
                            }`}
                          >
                            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-[#982522]' : ''}`} />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Expandable Comments Section */}
                    {openCommentsPostId === post.id && (
                      <div dir="rtl" className="mt-3 pt-3 border-t border-[#6F808B]/30 space-y-2.5">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAddComment(post)}
                            placeholder="نظر خود را بنویسید..."
                            className="flex-1 h-10 rounded-full border border-[#6F808B] bg-[#FDF8EF] px-4 text-sm text-[#1D3251] focus:outline-none focus:border-[#982522]"
                          />
                          <button
                            type="button"
                            onClick={() => handleAddComment(post)}
                            className="px-4 h-10 rounded-full bg-[#1D3251] text-[#FCEED4] text-xs font-bold hover:bg-[#152842] cursor-pointer"
                          >
                            ارسال نظر
                          </button>
                        </div>
                        {post.comments.length === 0 ? (
                          <p className="text-xs text-[#355D82] px-2">هنوز نظری ثبت نشده است. اولین نفر باشید!</p>
                        ) : (
                          post.comments.map((cm) => (
                            <div
                              key={cm.id}
                              className="flex items-start gap-2.5 bg-[#FDF4E4]/80 rounded-2xl p-2.5 border border-[#6F808B]/25"
                            >
                              <img
                                src={cm.authorAvatar}
                                alt={cm.authorName}
                                className="w-8 h-8 rounded-full object-cover shrink-0"
                              />
                              <div className="text-xs flex-1">
                                <p className="font-bold text-[#1D3251]">
                                  {cm.authorName}{' '}
                                  <span className="font-normal text-[#355D82]">· {cm.timeAgoFa}</span>
                                </p>
                                <p className="text-[#1D3251] mt-0.5 leading-relaxed">{cm.text}</p>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      <SiteFooterLinks />

      {/* Report Modal */}
      {reportModalPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#152842]/65"
          dir="rtl"
          onClick={() => setReportModalPost(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#FCEED4] border-2 border-[#982522] rounded-3xl p-6 text-[#1D3251] space-y-3"
          >
            <h3 className="amp-font-display text-2xl">گزارش محتوای نامناسب</h3>
            <p className="text-xs text-[#355D82]">
              گزارش مربوط به پست «{reportModalPost.authorName}»
            </p>
            <textarea
              rows={3}
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              placeholder="لطفاً دلیل گزارش را بنویسید..."
              className="w-full rounded-2xl border border-[#6F808B] bg-[#FDF8EF] p-3 text-sm focus:outline-none focus:border-[#982522]"
            />
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setReportModalPost(null)}
                className="px-4 py-2 rounded-full border border-[#6F808B] text-sm font-semibold cursor-pointer"
              >
                انصراف
              </button>
              <button
                type="button"
                onClick={handleSubmitReport}
                className="px-5 py-2 rounded-full bg-[#982522] text-[#FCEED4] text-sm font-bold cursor-pointer"
              >
                ثبت گزارش
              </button>
            </div>
          </div>
        </div>
      )}
    </AmphitriteBackdrop>
  );
}
