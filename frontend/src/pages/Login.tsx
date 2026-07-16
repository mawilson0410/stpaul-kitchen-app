import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../api';
import Footer from '../components/Footer';

const Login: React.FC = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem('token')) {
      navigate('/');
    }
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = await login(password);
    if (token) {
      navigate('/');
    } else {
      setError('Incorrect password');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-greek-blue-gradient">
      <div className="flex-1 flex items-center justify-center">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl shadow-lg w-full max-w-xs overflow-hidden flex flex-col"
        >
          <img
            src="/mikeandko.png"
            alt="Festival dancers"
            className="w-full h-44 object-cover object-top"
          />
          <div className="p-8 flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-center mb-2">Kitchen Login</h2>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              type="submit"
              className="bg-blue-500 text-white rounded py-2 font-semibold hover:bg-blue-600 transition"
            >
              Login
            </button>
            {error && <div className="text-red-500 text-center">{error}</div>}
          </div>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default Login;
