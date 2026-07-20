"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authApi } from "@/lib/api";
import { useAuthStore } from "@/store/authStore";

export default function RegisterPage() {
  const router = useRouter();
  const setSession = useAuthStore((state) => state.setSession);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await authApi.register({ firstName, lastName, email, password });
      const { user, accessToken, refreshToken } = response.data;

      setSession({
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
        },
        accessToken,
        refreshToken,
      });

      router.push("/");
    } catch (submissionError) {
      setError("Unable to create account. Check the backend and try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_0.9fr]">
      <section className="space-y-4">
        <div className="inline-flex rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700">Create your account</div>
        <h1 className="font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-slate-950">Start with a clean auth flow and a ready-made backend.</h1>
        <p className="max-w-xl text-slate-600">Register once, then reuse the same access and refresh token model your production store will need later.</p>
        <Link className="inline-flex text-sm font-semibold text-emerald-800 underline-offset-4 hover:underline" href="/login">
          Already have an account? Sign in.
        </Link>
      </section>

      <form onSubmit={handleSubmit} className="glass space-y-4 rounded-[2rem] p-6 shadow-glow">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-sm font-semibold text-slate-700" htmlFor="firstName">First name</label>
            <input id="firstName" value={firstName} onChange={(event) => setFirstName(event.target.value)} type="text" required className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-emerald-500" />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700" htmlFor="lastName">Last name</label>
            <input id="lastName" value={lastName} onChange={(event) => setLastName(event.target.value)} type="text" required className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-emerald-500" />
          </div>
        </div>
        <div>
          <label className="text-sm font-semibold text-slate-700" htmlFor="email">Email</label>
          <input id="email" value={email} onChange={(event) => setEmail(event.target.value)} type="email" required className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-emerald-500" />
        </div>
        <div>
          <label className="text-sm font-semibold text-slate-700" htmlFor="password">Password</label>
          <input id="password" value={password} onChange={(event) => setPassword(event.target.value)} type="password" required minLength={8} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-emerald-500" />
        </div>
        {error ? <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div> : null}
        <button type="submit" disabled={isSubmitting} className="w-full rounded-2xl bg-emerald-700 px-4 py-3 font-semibold text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-70">
          {isSubmitting ? "Creating account..." : "Create account"}
        </button>
      </form>
    </div>
  );
}