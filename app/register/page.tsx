import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">Register</h1>

      <input
        type="text"
        placeholder="Owner Name"
        className="w-full max-w-md border p-3 rounded"
      />

      <input
        type="email"
        placeholder="Email"
        className="w-full max-w-md border p-3 rounded"
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full max-w-md border p-3 rounded"
      />

      <Link
        href="/login"
        className="bg-black text-white p-3 rounded text-center"
      >
        Register
      </Link>
    </main>
  );
}