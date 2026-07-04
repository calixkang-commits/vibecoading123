import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface ButtonProps {
  href: string;
  variant?: "primary" | "secondary" | "ghost";
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}

export function Button({
  href,
  variant = "primary",
  children,
  className,
  external,
}: ButtonProps) {
  const styles = cn(
    "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all",
    variant === "primary" &&
      "bg-primary text-white hover:bg-primary/80 hover:shadow-lg hover:shadow-primary/25",
    variant === "secondary" &&
      "glass text-white hover:border-primary/30 hover:bg-primary/10",
    variant === "ghost" &&
      "text-muted hover:text-accent",
    className
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={styles}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={styles}>
      {children}
      {variant !== "ghost" && (
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      )}
    </Link>
  );
}
