import { useEffect, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { api } from '../services/api';
import { formatINR } from '../services/locations';

export default function Admin() {
  const [analytics, setAnalytics] = useState(null);
  const [inquiries, setInquiries] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api.getAnalytics(), api.getInquiries()])
      .then(([a, i]) => {
        setAnalytics(a);
        setInquiries(i.results);
      })
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <div className="max-w-6xl mx-auto px-6 py-16 text-red-700">{error}</div>;
  if (!analytics) return <div className="max-w-6xl mx-auto px-6 py-16 text-ink/50">Loading&hellip;</div>;

  const cityData = Object.entries(analytics.propertiesByCity).map(([city, count]) => ({
    city,
    count,
  }));

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="font-display text-3xl text-ink mb-8">Admin dashboard</h1>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Total listings', value: analytics.totalProperties },
          { label: 'Total inquiries', value: analytics.totalInquiries },
          { label: 'New inquiries', value: analytics.newInquiries },
          { label: 'Registered users', value: analytics.totalUsers },
        ].map((stat) => (
          <div key={stat.label} className="bg-sand rounded-xl2 border border-ink/10 p-5">
            <p className="text-xs uppercase tracking-wide text-ink/50">{stat.label}</p>
            <p className="font-display text-3xl text-ink mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white/60 rounded-xl2 border border-ink/10 p-5 mb-10">
        <h2 className="font-display text-xl text-ink mb-4">Listings by city</h2>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={cityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2B2A2515" />
            <XAxis dataKey="city" tick={{ fontSize: 12, fill: '#2B2A2599' }} />
            <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#2B2A2599' }} />
            <Tooltip />
            <Bar dataKey="count" fill="#5B6E52" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white/60 rounded-xl2 border border-ink/10 p-5">
        <h2 className="font-display text-xl text-ink mb-4">Recent inquiries</h2>
        {inquiries.length === 0 ? (
          <p className="text-sm text-ink/50">No inquiries yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-ink/50 border-b border-ink/10">
                  <th className="py-2 pr-4">Name</th>
                  <th className="py-2 pr-4">Contact</th>
                  <th className="py-2 pr-4">Property</th>
                  <th className="py-2 pr-4">Message</th>
                  <th className="py-2 pr-4">Received</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map((inq) => (
                  <tr key={inq.id} className="border-b border-ink/5 align-top">
                    <td className="py-3 pr-4">{inq.name}</td>
                    <td className="py-3 pr-4">{inq.phoneOrEmail}</td>
                    <td className="py-3 pr-4">
                      {inq.property
                        ? `${inq.property.title} (${formatINR(inq.property.price)})`
                        : 'General inquiry'}
                    </td>
                    <td className="py-3 pr-4 max-w-xs">{inq.message}</td>
                    <td className="py-3 pr-4 whitespace-nowrap text-ink/50">
                      {new Date(inq.createdAt).toLocaleDateString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
