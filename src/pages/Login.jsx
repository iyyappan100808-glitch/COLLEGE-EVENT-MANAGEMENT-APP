import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Login = ({ setIsLoggedIn, setUserRole }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] =   useState('');
  const [userType, setUserType] = useState('student');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const studentCredentials = {
    username: 'student',
    password: 'student123'
  };

  const facultyCredentials = {
    username: 'faculty',
    password: 'faculty123'
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Please fill in all fields');
      return;
    }

    const credentials = userType === 'student' ? studentCredentials : facultyCredentials;

    if (username === credentials.username && password === credentials.password) {
      setIsLoggedIn(true);
      setUserRole(userType);
      navigate('/');
    } else {
      setError(`Invalid ${userType} credentials`);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700 dark:from-gray-900 dark:to-gray-800">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 w-full max-w-md"
      >
        <h1 className="text-3xl font-bold text-center text-indigo-600 dark:text-indigo-400 mb-8">
          Login
        </h1>

        <form onSubmit={handleLogin} className="space-y-6">
          {/* User Type Selection */}
          <div className="flex gap-4">
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="userType"
                value="student"
                checked={userType === 'student'}
                onChange={(e) => setUserType(e.target.value)}
                className="w-4 h-4 text-indigo-600"
              />
              <span className="ml-2 text-gray-700 dark:text-gray-300">Student</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="userType"
                value="faculty"
                checked={userType === 'faculty'}
                onChange={(e) => setUserType(e.target.value)}
                className="w-4 h-4 text-indigo-600"
              />
              <span className="ml-2 text-gray-700 dark:text-gray-300">Faculty</span>
            </label>
          </div>

          {/* Username Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={`Enter ${userType} username`}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white transition"
            />
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white transition"
            />
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-200 px-4 py-3 rounded"
            >
              {error}
            </motion.div>
          )}

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition duration-200 transform hover:scale-105"
          >
            Login
          </button>
        </form>

        {/* Demo Credentials Info */}
        <div className="mt-8 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm">
          <p className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Demo Credentials:</p>
          <p className="text-gray-600 dark:text-gray-400">
            <strong>Student:</strong> username: student | password: student123
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            <strong>Faculty:</strong> username: faculty | password: faculty123
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
