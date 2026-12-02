import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FaCoffee, FaEye, FaEyeSlash } from 'react-icons/fa';
import { motion } from 'framer-motion';

function SignupPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await fetch(
        'http://localhost:5000/api/users/signup',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username,
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Signup failed');
      }

      setSuccess('Account created successfully! You can now log in.');

      setUsername('');
      setEmail('');
      setPassword('');
    } catch (err) {
      setError(
        err.message === 'Failed to fetch'
          ? 'Unable to connect to the server. Please try again.'
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Sign Up - BrewScout</title>
        <meta
          name="description"
          content="Create your BrewScout account and discover amazing cafes."
        />
      </Helmet>

      <div className="min-h-screen w-full bg-[#E8D9C5] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8"
        >
          <Link
            to="/"
            className="flex items-center gap-2 mb-8 text-[#6F4E37]"
          >
            <FaCoffee className="text-2xl" />
            <span className="font-semibold text-lg">brewScout</span>
          </Link>

          <h1 className="text-3xl font-bold text-[#2C2C2C]">
            Create an account
          </h1>

          <p className="text-[#6B6B6B] mt-2 mb-7">
            Join BrewScout and discover your next favourite cafe.
          </p>

          {error && (
            <p className="mb-5 p-3 rounded-xl bg-red-100 text-red-700 text-sm">
              {error}
            </p>
          )}

          {success && (
            <p className="mb-5 p-3 rounded-xl bg-green-100 text-green-700 text-sm">
              {success}{' '}
              <Link to="/login" className="font-semibold underline">
                Log in
              </Link>
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-2 text-[#2C2C2C]">
                Username
              </label>

              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                className="w-full p-3 rounded-xl border border-[#6F4E37]/20 focus:outline-none focus:border-[#FFB347]"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-[#2C2C2C]">
                Email address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full p-3 rounded-xl border border-[#6F4E37]/20 focus:outline-none focus:border-[#FFB347]"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-[#2C2C2C]">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  className="w-full p-3 pr-12 rounded-xl border border-[#6F4E37]/20 focus:outline-none focus:border-[#FFB347]"
                  required
                  minLength={6}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B6B6B]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full p-3 bg-[#FFB347] text-white font-semibold rounded-xl hover:bg-[#fca835] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm text-[#6B6B6B] mt-7">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-[#6F4E37] hover:text-[#FFB347]"
            >
              Log in
            </Link>
          </p>
        </motion.div>
      </div>
    </>
  );
}

export default SignupPage;
