import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminFetch, saveAdminToken } from "@/lib/adminApi";

export function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const result = await adminFetch<{ token: string }>("/admin/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      saveAdminToken(result.token);
      navigate("/admin");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Login failed.");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-ivory px-4">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md space-y-5 rounded-3xl border border-parchment bg-white p-8 shadow-sm"
      >
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-chilli uppercase">HimSwad</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Admin sign in</h1>
          <p className="mt-2 text-sm text-ink-muted">Staff accounts only. Customer registration cannot open this panel.</p>
        </div>
        <label className="block text-sm font-medium text-ink">
          Email
          <input
            type="email"
            required
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-1 w-full rounded-xl border border-parchment px-3 py-2"
          />
        </label>
        <label className="block text-sm font-medium text-ink">
          Password
          <input
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-1 w-full rounded-xl border border-parchment px-3 py-2"
          />
        </label>
        {error ? <p className="text-sm text-chilli">{error}</p> : null}
        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-full bg-ink px-4 py-3 text-sm font-semibold text-ivory disabled:opacity-60"
        >
          {pending ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </main>
  );
}
