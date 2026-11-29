import { DashboardNav } from "../../components/dashboard-nav";

export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background text-foreground">
      <header className="shrink-0 border-t-4 border-border bg-background">
        <div className="mx-auto flex h-13 w-full max-w-110 items-center px-5">
          <span
            aria-label="Coy"
            className="text-4xl font-bold leading-none tracking-[-0.12em]"
          >
            coy<span className="text-primary">.</span>
          </span>
        </div>
      </header>

      <main className="mx-auto flex min-h-0 w-full max-w-110 flex-1 flex-col px-5 md:max-w-2xl">
        {children}
      </main>

      <footer className="z-20 shrink-0 border-t-2 border-border bg-background">
        <DashboardNav />
      </footer>
    </div> 
  );
}
