"use client"

import MotionDiv from "@/components/motion/motion-div"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Hero Section */}
      <section className="container mx-auto flex flex-1 flex-col items-center justify-center text-center py-20">
        <MotionDiv className="max-w-3xl">
          <h1 className="font-heading text-5xl sm:text-6xl font-bold tracking-tight">
            Welcome to <span className="text-primary">Dynavo</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            The future of <strong>Inventory & Sales Management</strong>.  
            Track stock, manage sales, and get insights — all in the cloud.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard">
              <Button size="lg" className="gap-2">
                Get Started <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </Link>
          </div>
        </MotionDiv>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto py-20">
        <h2 className="text-center font-heading text-3xl sm:text-4xl font-bold mb-12">
          Why Choose Dynavo?
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Inventory Tracking", desc: "Real-time stock monitoring with low-stock alerts." },
            { title: "Smart Sales", desc: "Seamless POS and sales history tracking." },
            { title: "Insights", desc: "Daily, weekly & monthly reports for smarter decisions." },
            { title: "Cloud Sync", desc: "Access your data from any device, anytime." },
          ].map((f, i) => (
            <MotionDiv
              key={i}
              className="rounded-2xl border bg-card p-6 shadow-sm hover:shadow-lg transition-shadow"
            >
              <CheckCircle className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-heading text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm">{f.desc}</p>
            </MotionDiv>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-12">
            How Dynavo Works
          </h2>
          <div className="grid gap-12 sm:grid-cols-3">
            {[
              { step: "1", title: "Add Products", desc: "Quickly add your grocery items into the system." },
              { step: "2", title: "Make Sales", desc: "Sell items easily and auto-update inventory." },
              { step: "3", title: "View Insights", desc: "Track profit, sales, and restocking needs." },
            ].map((s, i) => (
              <MotionDiv
                key={i}
                className="rounded-xl border bg-card p-6 shadow-sm"
              >
                <div className="text-3xl font-bold text-primary mb-3">{s.step}</div>
                <h3 className="font-heading text-lg font-semibold">{s.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm">{s.desc}</p>
              </MotionDiv>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="container mx-auto py-20 text-center">
        <MotionDiv>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-6">
            Ready to make your store <span className="text-primary">smarter</span>?
          </h2>
          <Link href="/dashboard">
            <Button size="lg" className="gap-2">
              Start Free Today <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </MotionDiv>
      </section>

      {/* Footer */}
      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Dynavo. Built with ♥ for local businesses.
      </footer>
    </div>
  )
}
