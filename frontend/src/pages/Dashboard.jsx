import React, { useEffect, useState, useContext } from 'react';
import HerbCard from '../components/HerbCard';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const [herbs, setHerbs] = useState([]);
  const [query, setQuery] = useState('');
  const [user, setUser] = useState(null);
  const { token } = useContext(AuthContext);

  // ✅ Fetch logged-in user info
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/auth/me', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          const errorText = await res.text();
          console.error('Error fetching user:', errorText);
          return;
        }

        const data = await res.json();
        setUser(data);
      } catch (error) {
        console.error('User fetch error:', error);
      }
    };

    if (token) fetchUser();
  }, [token]);

  // ✅ Fetch all herbs or search herbs
  const fetchHerbs = async () => {
    try {
      let res;

      if (query.trim()) {
        // ✅ POST search request
        res = await fetch('http://localhost:5000/api/herbs/search', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ query }),
        });
      } else {
        // ✅ GET all herbs
        res = await fetch('http://localhost:5000/api/herbs');
      }

      if (!res.ok) {
        const errText = await res.text();
        console.error('Herbs fetch error:', errText);
        return;
      }

      const data = await res.json();
      setHerbs(data);
    } catch (err) {
      console.error('Fetch herbs failed:', err);
    }
  };

  // ✅ Initial herb load
  useEffect(() => {
    fetchHerbs();
  }, []);

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">
      {/* User Profile */}
      {user && (
        <div className="flex items-center justify-between mb-6 bg-gray-800 p-4 rounded-lg shadow-lg">
          <div>
            <h2 className="text-xl font-bold">
              Welcome, {user.name || 'Herb Enthusiast'} 🌱
            </h2>
            <p className="text-gray-400">{user.email}</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center text-lg font-bold">
            {(user.name || 'U')[0].toUpperCase()}
          </div>
        </div>
      )}

      {/* Dashboard Title */}
      <h1 className="text-3xl font-bold mb-6 text-center">Herb Dashboard</h1>

      {/* Search Input */}
      <div className="max-w-md mx-auto mb-6 flex">
        <input
          type="text"
          placeholder="Search herbs..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && fetchHerbs()}
          className="flex-1 p-3 rounded-l-lg border border-gray-700 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <button
          onClick={fetchHerbs}
          className="px-4 py-2 bg-purple-600 rounded-r-lg hover:bg-purple-700 transition"
        >
          Search
        </button>
      </div>

      {/* Herb Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {herbs.length > 0 ? (
          herbs.map((herb) => <HerbCard key={herb._id} herb={herb} />)
        ) : (
          <p className="text-center text-gray-400">No herbs found.</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
