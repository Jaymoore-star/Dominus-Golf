import { useState, type FormEvent } from 'react';
import { supabase } from '../lib/supabase';

/**
 * Email-only beta tester sign-up for products that are not out yet.
 * Writes to Supabase `beta_signups` (supabase/migrations/0013_beta_signups.sql),
 * which is insert-only for the public key: the list is read in the dashboard.
 */

export type BetaProduct = 'mycoach' | 'truimpact' | 'tour-pure-men' | 'tour-pure-women' | 'tour-pure-jr';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function BetaSignup({
  product,
  buttonLabel = 'Join the beta',
  successMessage = "You're on the list. We'll email you when beta spots open.",
}: {
  product: BetaProduct;
  buttonLabel?: string;
  successMessage?: string;
}) {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const clean = email.trim().toLowerCase();
    if (!EMAIL_RE.test(clean)) {
      setState('error');
      setMessage('Enter a valid email address.');
      return;
    }
    setState('sending');
    const { error } = await supabase.from('beta_signups').insert({ product, email: clean });
    // 23505 = already on this list: that is a success from the visitor's side.
    if (!error || error.code === '23505') {
      setState('done');
      setMessage(successMessage);
      return;
    }
    setState('error');
    setMessage(
      error.code === '42P01' || error.code === 'PGRST205' || error.code === '23514'
        ? "Beta sign-ups aren't open yet. Check back soon."
        : 'Something went wrong. Please try again.',
    );
  };

  if (state === 'done') {
    return (
      <p role="status" className="font-sans text-base text-accent border border-accent/30 bg-accent/10 px-6 py-5">
        {message}
      </p>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="w-full">
      <div className="flex flex-col sm:flex-row gap-3">
        <label htmlFor={`beta-email-${product}`} className="sr-only">
          Email address
        </label>
        <input
          id={`beta-email-${product}`}
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state === 'error') setState('idle');
          }}
          placeholder="you@example.com"
          className="flex-1 min-w-0 bg-background border border-border px-4 py-4 font-sans text-base sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent"
        />
        <button
          type="submit"
          disabled={state === 'sending'}
          className="font-sans font-semibold text-xs tracking-widest uppercase px-8 py-4 min-h-[48px] bg-accent text-accent-foreground hover:bg-accent/90 transition-colors disabled:opacity-60"
        >
          {state === 'sending' ? 'Joining…' : buttonLabel}
        </button>
      </div>
      {state === 'error' && (
        <p role="alert" className="font-sans text-sm text-red-400 mt-3">
          {message}
        </p>
      )}
      <p className="font-sans text-xs text-muted-foreground mt-3">
        Updates about this product only. No spam.
      </p>
    </form>
  );
}
