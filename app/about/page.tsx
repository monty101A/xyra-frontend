import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-10 space-y-2">
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              About Xyra
            </h1>
            <p className="text-muted-foreground text-lg">
              Xyra helps you shop smarter by comparing prices across platforms and
              rewarding you with points on every purchase.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
            <p className="text-muted-foreground">
              We bring together the best deals from trusted marketplaces so you can
              quickly find the right product at the right price.
            </p>
            <p className="text-muted-foreground">
              Have feedback or want to partner with us? Reach out at{" "}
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

