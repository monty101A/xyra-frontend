import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { SearchResults } from "@/components/search-results";

export const dynamic = "force-dynamic";

type SearchPageProps = {
  searchParams?: Promise<{ q?: string }> | { q?: string };
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const sp = await Promise.resolve(searchParams ?? {});
  const rawQ = sp.q ?? "";
  const query = typeof rawQ === "string" ? rawQ.trim() : "";

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Button
              variant="outline"
              className="w-fit rounded-full border-border bg-secondary/50 hover:bg-secondary"
              asChild
            >
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" aria-hidden />
                Back to home
              </Link>
            </Button>
          </div>

          <div className="mb-10 space-y-2">
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Search results
            </h1>
            <SearchResults query={query} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
