export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center p-4">
        <div className="mt-6 text-sm text-zinc-500">
          Version: {process.env.NEXT_PUBLIC_APP_VERSION ?? "dev"}
        </div>
      </main>
    </div>
  );
}
