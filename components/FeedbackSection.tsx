
import React, { useState } from 'react';
import { Feedback, User } from '../types.ts';

interface FeedbackSectionProps {
  videoId: string;
  user: User;
  feedbacks: Feedback[];
  onAddFeedback: (feedback: Omit<Feedback, 'id' | 'timestamp'>) => void;
}

export const FeedbackSection: React.FC<FeedbackSectionProps> = ({ videoId, user, feedbacks, onAddFeedback }) => {
  const [rating, setRating] = useState<'like' | 'dislike' | 'neutral'>('neutral');
  const [comment, setComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    onAddFeedback({
      userId: user.id,
      videoId,
      rating,
      comment
    });
    setComment('');
    setRating('neutral');
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 mb-6">Submit Your Feedback</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setRating('like')}
              className={`flex-1 py-3 px-4 rounded-xl border-2 flex items-center justify-center gap-2 transition-all ${
                rating === 'like' ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-100 hover:border-slate-200 text-slate-600'
              }`}
            >
              Liked It
            </button>
            <button
              type="button"
              onClick={() => setRating('neutral')}
              className={`flex-1 py-3 px-4 rounded-xl border-2 flex items-center justify-center gap-2 transition-all ${
                rating === 'neutral' ? 'border-amber-500 bg-amber-50 text-amber-700' : 'border-slate-100 hover:border-slate-200 text-slate-600'
              }`}
            >
              Neutral
            </button>
            <button
              type="button"
              onClick={() => setRating('dislike')}
              className={`flex-1 py-3 px-4 rounded-xl border-2 flex items-center justify-center gap-2 transition-all ${
                rating === 'dislike' ? 'border-rose-500 bg-rose-50 text-rose-700' : 'border-slate-100 hover:border-slate-200 text-slate-600'
              }`}
            >
              Didn't Like
            </button>
          </div>
          <div>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="What did you think?"
              className="w-full h-32 px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg"
          >
            Submit Feedback
          </button>
        </form>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-900">Recent Activity ({feedbacks.length})</h3>
        <div className="space-y-4">
          {feedbacks.map(f => (
            <div key={f.id} className="bg-white p-5 rounded-2xl border border-slate-100 flex gap-4">
              <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                f.rating === 'like' ? 'bg-emerald-100 text-emerald-600' : 
                f.rating === 'dislike' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'
              }`}>
                {f.rating === 'like' ? '👍' : f.rating === 'dislike' ? '👎' : '😐'}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">User {f.userId.slice(-4)}</p>
                <p className="text-slate-600 text-sm leading-relaxed">{f.comment}</p>
              </div>
            </div>
          )).reverse()}
        </div>
      </div>
    </div>
  );
};
