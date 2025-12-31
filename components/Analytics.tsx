
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, Legend 
} from 'recharts';
import { AppState } from '../types.ts';

interface AnalyticsProps {
  state: AppState;
}

export const Analytics: React.FC<AnalyticsProps> = ({ state }) => {
  const totalViews = state.videos.reduce((sum, v) => sum + v.views, 0);
  const totalFeedback = state.feedback.length;
  
  const ratingData = [
    { name: 'Likes', value: state.feedback.filter(f => f.rating === 'like').length, color: '#10b981' },
    { name: 'Neutral', value: state.feedback.filter(f => f.rating === 'neutral').length, color: '#f59e0b' },
    { name: 'Dislikes', value: state.feedback.filter(f => f.rating === 'dislike').length, color: '#f43f5e' },
  ].filter(d => d.value > 0);

  const videoPerformance = state.videos.map(v => {
    const feedback = state.feedback.filter(f => f.videoId === v.id);
    return {
      name: v.title.slice(0, 10),
      likes: feedback.filter(f => f.rating === 'like').length,
      dislikes: feedback.filter(f => f.rating === 'dislike').length,
    };
  });

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Views', value: totalViews },
          { label: 'Feedback', value: totalFeedback },
          { label: 'Insights', value: Object.keys(state.insights).length },
          { label: 'Status', value: 'Active' }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">{stat.label}</span>
            <p className="text-2xl font-black text-slate-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm h-[400px]">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Sentiment Breakdown</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={ratingData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value">
                {ratingData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm h-[400px]">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Feedback Engagement</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={videoPerformance}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="likes" fill="#10b981" />
              <Bar dataKey="dislikes" fill="#f43f5e" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
