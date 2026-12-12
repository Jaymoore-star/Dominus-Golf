import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

/**
 * Why the prompt opened. 'checkout' is the one case left that gates a
 * purchase: a shopper with a 10% welcome code, which only works for the
 * signed-in account it was emailed to. The modal then offers guest checkout
 * at full price as well. Guest checkout without a code is never gated.
 */
export type AuthPromptReason = 'checkout' | 'default';

type AuthPromptValue = {
  isOpen: boolean;
  reason: AuthPromptReason;
  open: (reason?: AuthPromptReason) => void;
  close: () => void;
};

const AuthPromptContext = createContext<AuthPromptValue | null>(null);

export function AuthPromptProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [reason, setReason] = useState<AuthPromptReason>('default');
  const open = useCallback((why: AuthPromptReason = 'default') => {
    setReason(why);
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);
  const value = useMemo<AuthPromptValue>(
    () => ({ isOpen, reason, open, close }),
    [isOpen, reason, open, close],
  );
  return <AuthPromptContext.Provider value={value}>{children}</AuthPromptContext.Provider>;
}

export function useAuthPrompt(): AuthPromptValue {
  const ctx = useContext(AuthPromptContext);
  if (!ctx) throw new Error('useAuthPrompt must be used within AuthPromptProvider');
  return ctx;
}
