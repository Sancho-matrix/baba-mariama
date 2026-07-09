import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FloatingHearts } from '../components/HeartAnimation';
import { Heart, Lock, User, AlertCircle, Calendar, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Login() {
  const { login, register } = useApp();
  const [isRegistering, setIsRegistering] = useState(false);
  
  // Login fields
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  // Registration fields
  const [user1Name, setUser1Name] = useState('');
  const [user1Username, setUser1Username] = useState('');
  const [user1Password, setUser1Password] = useState('');
  const [user2Name, setUser2Name] = useState('');
  const [user2Username, setUser2Username] = useState('');
  const [user2Password, setUser2Password] = useState('');
  const [anniversaryDate, setAnniversaryDate] = useState('');

  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      setError('Please fill in both fields');
      return;
    }
    setError('');
    setLoading(true);

    const success = await login(username.trim(), password);
    if (!success) {
      setError('Invalid username or password. Check details or create a new space!');
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !user1Name || 
      !user1Username || 
      !user1Password || 
      !user2Name || 
      !user2Username || 
      !user2Password
    ) {
      setError('Please fill in all partner account details');
      return;
    }
    
    setError('');
    setSuccessMsg('');
    setLoading(true);

    const result = await register({
      user1Name,
      user1Username,
      user1Password,
      user2Name,
      user2Username,
      user2Password,
      anniversaryDate: anniversaryDate || undefined
    });

    setLoading(false);
    if (result.success) {
      setSuccessMsg('Your journal space was created! You can now log in below.');
      setIsRegistering(false);
      // Pre-fill username with first partner's username for convenience
      setUsername(user1Username);
      // Clear fields
      setUser1Name('');
      setUser1Username('');
      setUser1Password('');
      setUser2Name('');
      setUser2Username('');
      setUser2Password('');
      setAnniversaryDate('');
    } else {
      setError(result.error || 'Failed to create account');
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg dark:bg-zinc-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Floating Hearts background */}
      <FloatingHearts count={15} />

      {/* Auth Container Card */}
      <motion.div
        className="w-full max-w-lg card-glass p-8 shadow-2xl z-10"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className="text-center mb-6">
          <motion.div
            className="inline-block bg-pink-100 dark:bg-rose-950/50 p-3.5 rounded-full mb-3 text-rose-500"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
          >
            <Heart className="w-8 h-8 fill-current" />
          </motion.div>
          <h1 className="font-display text-3xl font-black text-pink-700 dark:text-pink-400 tracking-tight">
            Our Journey
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1 font-medium">
            {isRegistering ? 'Set up a beautiful shared journal space' : 'A private space just for the two of us ❤️'}
          </p>
        </div>

        {/* Global Notifications */}
        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              key="error"
              className="mb-5 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40 text-red-600 dark:text-red-400 p-3.5 rounded-2xl text-xs font-medium flex items-start gap-2"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </motion.div>
          )}

          {successMsg && (
            <motion.div
              key="success"
              className="mb-5 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 text-emerald-600 dark:text-emerald-400 p-3.5 rounded-2xl text-xs font-medium flex items-start gap-2"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-500" />
              <span>{successMsg}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic Forms */}
        <AnimatePresence mode="wait">
          {!isRegistering ? (
            <motion.form
              key="login-form"
              onSubmit={handleLoginSubmit}
              className="space-y-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider pl-1">
                  Who are you?
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your username..."
                    className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 rounded-2xl py-3 pl-11 pr-4 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-pink-300 dark:focus:ring-pink-800/50 transition-all text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider pl-1">
                  Your password
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your secret password..."
                    className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 rounded-2xl py-3 pl-11 pr-4 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-pink-300 dark:focus:ring-pink-800/50 transition-all text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all transform active:scale-[0.98] mt-2 cursor-pointer flex items-center justify-center gap-2"
              >
                {loading ? (
                  <span className="w-5 h-5 border-2 border-white/55 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Enter Our Journal</span>
                    <Heart className="w-4 h-4 fill-current" />
                  </>
                )}
              </button>
            </motion.form>
          ) : (
            <motion.form
              key="register-form"
              onSubmit={handleRegisterSubmit}
              className="space-y-4 max-h-[55vh] overflow-y-auto pr-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Partner 1 Section */}
              <div className="p-4 rounded-2xl bg-pink-50/20 dark:bg-zinc-800/20 border border-pink-100/10 space-y-3">
                <div className="flex items-center gap-2 pb-1 border-b border-pink-100/10">
                  <span className="w-2 h-2 rounded-full bg-pink-500" />
                  <span className="text-xs font-bold text-pink-600 dark:text-pink-400 uppercase tracking-wider">Partner 1 (You)</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase pl-1">Display Name</label>
                    <input
                      type="text"
                      required
                      value={user1Name}
                      onChange={(e) => setUser1Name(e.target.value)}
                      placeholder="e.g. Alex"
                      className="w-full bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-xl py-2.5 px-3 text-zinc-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-pink-300 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase pl-1">Username (Login)</label>
                    <input
                      type="text"
                      required
                      value={user1Username}
                      onChange={(e) => setUser1Username(e.target.value)}
                      placeholder="e.g. alex"
                      className="w-full bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-xl py-2.5 px-3 text-zinc-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-pink-300 text-xs"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase pl-1">Password</label>
                  <input
                    type="password"
                    required
                    value={user1Password}
                    onChange={(e) => setUser1Password(e.target.value)}
                    placeholder="Choose a private password..."
                    className="w-full bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-xl py-2.5 px-3 text-zinc-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-pink-300 text-xs"
                  />
                </div>
              </div>

              {/* Partner 2 Section */}
              <div className="p-4 rounded-2xl bg-purple-50/20 dark:bg-zinc-800/20 border border-purple-100/10 space-y-3">
                <div className="flex items-center gap-2 pb-1 border-b border-purple-100/10">
                  <span className="w-2 h-2 rounded-full bg-purple-500" />
                  <span className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider">Partner 2 (Your Love)</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase pl-1">Display Name</label>
                    <input
                      type="text"
                      required
                      value={user2Name}
                      onChange={(e) => setUser2Name(e.target.value)}
                      placeholder="e.g. Emma"
                      className="w-full bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-xl py-2.5 px-3 text-zinc-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-pink-300 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase pl-1">Username (Login)</label>
                    <input
                      type="text"
                      required
                      value={user2Username}
                      onChange={(e) => setUser2Username(e.target.value)}
                      placeholder="e.g. emma"
                      className="w-full bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-xl py-2.5 px-3 text-zinc-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-pink-300 text-xs"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase pl-1">Password</label>
                  <input
                    type="password"
                    required
                    value={user2Password}
                    onChange={(e) => setUser2Password(e.target.value)}
                    placeholder="Choose their private password..."
                    className="w-full bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-xl py-2.5 px-3 text-zinc-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-pink-300 text-xs"
                  />
                </div>
              </div>

              {/* Anniversary Date */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider pl-1 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  Anniversary Date (Optional)
                </label>
                <input
                  type="date"
                  value={anniversaryDate}
                  onChange={(e) => setAnniversaryDate(e.target.value)}
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 rounded-2xl py-3 px-4 text-zinc-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-pink-300 dark:focus:ring-pink-800/50 text-sm cursor-pointer"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold py-3.5 rounded-2xl shadow-lg hover:shadow-xl transition-all transform active:scale-[0.98] mt-2 cursor-pointer flex items-center justify-center gap-2 text-sm"
              >
                {loading ? (
                  <span className="w-5 h-5 border-2 border-white/55 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Create Our Journal Space</span>
                    <Sparkles className="w-4 h-4 fill-current text-yellow-200" />
                  </>
                )}
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Unified Toggle Link */}
        <div className="mt-6 pt-5 border-t border-pink-50 dark:border-zinc-800 text-center">
          <button
            onClick={() => {
              setIsRegistering(!isRegistering);
              setError('');
              setSuccessMsg('');
            }}
            className="text-xs font-bold text-pink-600 dark:text-pink-400 hover:text-pink-700 dark:hover:text-pink-300 transition-colors cursor-pointer"
          >
            {isRegistering ? 'Already have accounts? Sign in here' : "Set up your custom space? Create accounts here"}
          </button>
        </div>

        {/* Simple preloaded credentials banner (Only visible on login screen as reference) */}
        {!isRegistering && (
          <div className="mt-4 text-center">
            <span className="text-[10px] text-zinc-400 dark:text-zinc-500">
              Preloaded defaults: <strong className="text-zinc-500 dark:text-zinc-400">partner1 / partner2</strong> (Password: <strong className="text-zinc-500 dark:text-zinc-400">love</strong>)
            </span>
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default Login;
