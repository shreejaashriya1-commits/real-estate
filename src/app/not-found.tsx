import Link from "next/link";
import { routes } from "@/config/routes";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-sm uppercase tracking-widest text-muted-foreground">404</p>
      <h1 className="mt-4 font-heading text-4xl">Page not found</h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href={routes.home}
        className="mt-8 text-sm font-medium text-primary underline-offset-4 hover:underline"
      >
        Return home
      </Link>
    </section>
  );
}
