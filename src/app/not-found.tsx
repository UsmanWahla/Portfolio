import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center section-padding">
      <div className="text-center">
        <h1 className="text-8xl font-bold gradient-text">404</h1>
        <p className="mt-4 text-xl text-muted">Page not found</p>
        <p className="mt-2 text-sm text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Button className="mt-8" asChild>
          <Link href="/">
            <Home size={18} />
            Back to Home
          </Link>
        </Button>
      </div>
    </div>
  );
}
