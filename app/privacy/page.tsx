import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-10 space-y-2">
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground text-lg">
              We respect your privacy and keep data collection to what&apos;s needed
              to run Xyra.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 space-y-4 text-muted-foreground">
            <p>
              Xyra may store an authentication token in your browser&apos;s local
              storage to keep you logged in and to fetch your wallet balance.
            </p>
            <p>
              When you click an affiliate link while logged in, we may send the
              order amount and platform to our backend to calculate points earned.
            </p>
            <p>
              For questions about privacy, contact{" "}
              <a
                href="mailto:hello@xyra.in"
                className="text-foreground underline underline-offset-4"
              >
                hello@xyra.in
              </a>
              .
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

