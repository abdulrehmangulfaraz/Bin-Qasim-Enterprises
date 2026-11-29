import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertCircle, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/auth-context';
import BrandLogo from '../components/BrandLogo';
import ThemeToggle from '../components/ThemeToggle';

const Login = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    if (login(password)) {
      navigate('/admin');
    } else {
      setError('Incorrect password. Please verify credentials and try again.');
    }
  };

  return (
    <div className="min-h-screen bg-canvas bg-drafting-grid text-ink-secondary flex flex-col justify-between px-5 lg:px-8 py-6 lg:py-8 transition-colors duration-500">
      <header className="container mx-auto flex items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 min-h-[44px] font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary hover:text-accent transition-colors"
        >
          <ArrowLeft size={14} strokeWidth={1.5} />
          <span>Return to Site</span>
        </Link>
        <ThemeToggle />
      </header>

      <main className="w-full max-w-md mx-auto my-auto py-10 lg:py-12">
        <div className="mb-8 lg:mb-10 pb-6 lg:pb-8 border-b border-[var(--border-subtle)]">
          <BrandLogo />
          <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-accent mt-7 lg:mt-8 mb-2">
            Restricted Archive
          </span>
          <h1 className="font-display text-[1.45rem] sm:text-[1.75rem] lg:text-[2.5rem] font-semibold tracking-[-0.025em] lg:tracking-[-0.03em] leading-[1.18] lg:leading-[1.12] text-ink-primary">
            Studio <span className="text-accent font-semibold">Access</span>
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label
              htmlFor="password"
              className="block font-sans text-[12px] font-medium text-ink-secondary mb-1"
            >
              Administrator Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className="w-full bg-transparent border-0 border-b border-[var(--border-subtle)] focus:border-accent focus:outline-none px-0 py-3.5 text-[16px] text-ink-primary placeholder:text-ink-secondary/60 transition-colors rounded-none"
              placeholder="Enter studio password"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="p-4 rounded-2xl bg-red-500/10 border border-red-500/40 text-red-700 dark:text-red-300 font-sans text-[13px] flex items-start gap-2.5"
            >
              <AlertCircle size={16} strokeWidth={1.5} className="text-red-500 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 bg-accent hover:bg-accent-hover text-[#F6F3EE] font-sans text-[13px] font-medium tracking-[0.01em] py-4 px-6 rounded-full transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <span>Enter Admin Studio</span>
            <ArrowRight size={15} strokeWidth={1.5} />
          </button>
        </form>
      </main>

      <footer className="container mx-auto text-center font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
        Bin Qasim Enterprises · Karachi
      </footer>
    </div>
  );
};

export default Login;
