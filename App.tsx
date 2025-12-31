
import React, { useState, useEffect, useMemo } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { AppState, User, Feedback } from './types.ts';
import { MOCK_VIDEOS, STORAGE_KEY } from './constants.ts';
import { generateVideoInsights } from './services/geminiService.ts';
import { Layout } from './components/Layout.tsx';
import { VideoGrid } from './components/VideoGrid.tsx';
import { FeedbackSection } from './components/FeedbackSection.tsx';
import { InsightsPanel } from './components/InsightsPanel.tsx';
import { Analytics } from './components/Analytics.tsx';
import { Auth } from './components/Auth.tsx';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...parsed, videos: MOCK_VIDEOS };
      }
    } catch (e) {
      console.error("Failed to load state", e);
    }
    return {
      currentUser: null,
      videos: MOCK_VIDEOS,
      feedback: [],
      insights: {}
    };
  });

  const [insightLoading, setInsightLoading] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const handleLogin = (user: User) => {
    setState(prev => ({ ...prev, currentUser: user }));
  };

  const handleLogout = () => {
    setState(prev => ({ ...prev, currentUser: null }));
  };

  const handleAddFeedback = (feedbackData: Omit<Feedback, 'id' | 'timestamp'>) => {
    const newFeedback: Feedback = {
      ...feedbackData,
      id: `fb_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now()
    };

    setState(prev => ({
      ...prev,
      feedback: [...prev.feedback, newFeedback]
    }));
  };

  const handleGenerateInsights = async (videoId: string) => {
    const videoFeedback = state.feedback.filter(f => f.videoId === videoId);
    if (videoFeedback.length === 0) return;

    setInsightLoading(prev => ({ ...prev, [videoId]: true }));
    try {
      const result = await generateVideoInsights(videoId, videoFeedback);
      if (result) {
        setState(prev => ({
          ...prev,
          insights: {
            ...prev.insights,
            [videoId]: result
          }
        }));
      }
    } catch (error) {
      console.error("Insight generation failed", error);
    } finally {
      setInsightLoading(prev => ({ ...prev, [videoId]: false }));
    }
  };

  const filteredVideos = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return state.videos;
    return state.videos.filter(v => 
      v.title.toLowerCase().includes(query) || 
      v.category.toLowerCase().includes(query)
    );
  }, [searchQuery, state.videos]);

  const DashboardHome = () => (
    <div className="space-y-12">
      <div>
        <h1 className="text-3xl font-black text-slate-900 mb-2">Welcome Back, {state.currentUser?.name}</h1>
        <p className="text-slate-500">Here's a look at your video performance and feedback analytics.</p>
      </div>
      <Analytics state={state} />
      <div className="mt-12">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Your Recent Content</h2>
        <VideoGrid videos={state.videos.slice(0, 3)} />
      </div>
    </div>
  );

  const VideoDetail = () => {
    const { id } = useParams<{ id: string }>();
    const video = state.videos.find(v => v.id === id);
    if (!video) return <Navigate to="/" />;

    const feedbacks = state.feedback.filter(f => f.videoId === video.id);
    const insight = state.insights[video.id] || null;

    return (
      <div className="max-w-7xl mx-auto space-y-8 pb-20">
        <div className="flex flex-col xl:flex-row gap-8">
          <div className="flex-1 space-y-8">
            <div className="bg-black rounded-2xl overflow-hidden aspect-video shadow-2xl relative group">
              <video 
                src={video.url} 
                controls 
                poster={video.thumbnail}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h1 className="text-2xl font-bold text-slate-900 mb-2">{video.title}</h1>
              <p className="text-slate-600 leading-relaxed">{video.description}</p>
              <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-6 text-sm">
                <span className="font-bold text-indigo-600 uppercase tracking-tighter bg-indigo-50 px-3 py-1 rounded">{video.category}</span>
                <span className="text-slate-400 font-medium">{video.views.toLocaleString()} Total Views</span>
              </div>
            </div>

            <FeedbackSection 
              videoId={video.id} 
              user={state.currentUser!} 
              feedbacks={feedbacks} 
              onAddFeedback={handleAddFeedback}
            />
          </div>

          <div className="w-full xl:w-[400px] shrink-0">
            <div className="sticky top-24">
              <InsightsPanel 
                insight={insight} 
                loading={!!insightLoading[video.id]} 
                onGenerate={() => handleGenerateInsights(video.id)}
                hasFeedback={feedbacks.length > 0}
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (!state.currentUser) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <Router>
      <Layout user={state.currentUser} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<DashboardHome />} />
          <Route path="/videos" element={
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-black text-slate-900">Your Video Library</h1>
                  <p className="text-slate-500 mt-1">Browse and manage your hosted content</p>
                </div>
                
                <div className="relative w-full md:w-80 group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    placeholder="Search titles or categories..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="block w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                    >
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
              </div>

              {filteredVideos.length > 0 ? (
                <VideoGrid videos={filteredVideos} />
              ) : (
                <div className="bg-white rounded-3xl border-2 border-dashed border-slate-200 p-20 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-50 rounded-2xl mb-4">
                    <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">No videos found</h3>
                  <p className="text-slate-500 max-w-xs mx-auto mt-2">
                    We couldn't find anything matching "{searchQuery}". Try a different search term.
                  </p>
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="mt-6 text-indigo-600 font-bold hover:text-indigo-700 underline underline-offset-4"
                  >
                    Clear Search
                  </button>
                </div>
              )}
            </div>
          } />
          <Route path="/videos/:id" element={<VideoDetail />} />
          <Route path="/analytics" element={
            <div className="space-y-8">
              <h1 className="text-3xl font-black text-slate-900">Advanced Analytics</h1>
              <Analytics state={state} />
            </div>
          } />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
