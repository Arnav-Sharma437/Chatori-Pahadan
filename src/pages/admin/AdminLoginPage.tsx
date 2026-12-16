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
    <main className="admin-app grid min-h-screen bg-[#1c1714] lg:grid-cols-[1.1fr_0.9fr]">
      <section className="hidden flex-col justify-between p-12 text-[#f6f1ea] lg:flex">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#008F86] font-display text-xl font-semibold">H</span>
          <p className="font-display text-2xl font-semibold">HimSwad</p>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#e7b15a] uppercase">Store admin</p>
          <h1 className="mt-3 max-w-md font-display text-5xl leading-[1.05] font-semibold">Run the shop without opening the code.</h1>
        </div>
        <p className="text-sm text-[#cbbfb2]">Products, orders, banners, and branding for the live store.</p>
      </section>
      <form
        onSubmit={onSubmit}
        className="flex flex-col justify-center bg-[#f3f0ea] px-6 py-16 sm:px-16"
      >
        <div className="mx-auto w-full max-w-md space-y-5">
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
          className="w-full rounded-lg bg-ink px-4 py-3 text-sm font-semibold text-ivory disabled:opacity-60"
        >
          {pending ? "Signing in…" : "Sign in"}
        </button>
        </div>
      </form>
    </main>
  );
}
