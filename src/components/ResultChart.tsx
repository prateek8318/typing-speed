import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { WpmPoint } from '../hooks/useTypingTest';

export default function ResultChart({ data }: { data: WpmPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 5, right: 10, bottom: 5, left: -20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#4a4d51" vertical={false} />
        <XAxis dataKey="time" stroke="#646669" tick={{ fill: '#646669' }} tickLine={false} axisLine={false} />
        <YAxis stroke="#646669" tick={{ fill: '#646669' }} tickLine={false} axisLine={false} />
        <Tooltip
          contentStyle={{ background: '#2c2e31', border: '1px solid #4a4d51', borderRadius: 8, color: '#d1d0c5' }}
          labelFormatter={(l) => `${l}s`}
        />
        <Line type="monotone" dataKey="wpm" name="wpm" stroke="#e2b714" strokeWidth={3} dot={false} isAnimationActive={false} />
        <Line type="monotone" dataKey="raw" name="raw" stroke="#646669" strokeWidth={2} dot={false} isAnimationActive={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
