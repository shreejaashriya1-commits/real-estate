type AuthLayoutProps = {
  children: React.ReactNode;
};

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-background px-4">
      <main
        id="main-content"
        className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-soft"
      >
        {children}
      </main>
    </div>
  );
}
