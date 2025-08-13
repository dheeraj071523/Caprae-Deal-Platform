// src/store/onboarding-store.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type OnboardingState = {
  role: 'buyer' | 'seller' | null;
  formData: Record<string, any>;
  setRole: (role: 'buyer' | 'seller') => void;
  updateFormData: (data: Record<string, any>) => void;
};

function sanitizeSerializable(input: any): any {
  if (input == null) return input;
  const t = typeof input;
  if (t === 'string' || t === 'number' || t === 'boolean') return input;
  if (Array.isArray(input)) return input.map(sanitizeSerializable).filter((v) => v !== undefined);
  if (t === 'object') {
    // Filter out DOM nodes, functions, symbols, and React internals
    const isDomNode = (input as any)?.nodeType === 1 || (input as any)?.ownerDocument;
    if (isDomNode) return undefined;
    const result: Record<string, any> = {};
    for (const [k, v] of Object.entries(input)) {
      const tv = typeof v;
      if (tv === 'function' || tv === 'symbol') continue;
      const cleaned = sanitizeSerializable(v);
      if (cleaned !== undefined) result[k] = cleaned;
    }
    return result;
  }
  return undefined;
}

function safeStringify(value: unknown): string {
  const seen = new WeakSet<any>();
  return JSON.stringify(value, (key, val) => {
    if (typeof val === 'object' && val !== null) {
      // Drop DOM nodes and React fibers
      if ((val as any)?.nodeType === 1 || (val as any)?.ownerDocument) return undefined;
      if (seen.has(val)) return undefined;
      seen.add(val);
    }
    if (typeof val === 'function' || typeof val === 'symbol') return undefined;
    return val;
  });
}

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      role: null,
      formData: {},
      setRole: (role) => set(() => ({ role })),
      updateFormData: (data) =>
        set((state) => ({ formData: { ...state.formData, ...sanitizeSerializable(data) } })),
    }),
    {
      name: 'onboarding-storage',
      version: 2,
      migrate: (persistedState: any) => {
        if (!persistedState || typeof persistedState !== 'object') {
          return { role: null, formData: {} } as OnboardingState;
        }
        return {
          role: persistedState.role ?? null,
          formData: sanitizeSerializable(persistedState.formData) ?? {},
        } as Partial<OnboardingState> as OnboardingState;
      },
      partialize: (state) => ({
        role: state.role,
        formData: sanitizeSerializable(state.formData) as Record<string, any>,
      }),
      serialize: (state) => safeStringify(state),
    }
  )
);