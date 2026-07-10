import { Link } from 'react-router-dom';
import { Container, Button } from '@/components/ui';

export function NotFound() {
  return (
    <Container className="flex flex-1 flex-col items-center justify-center gap-4 py-32 text-center">
      <span className="text-accent text-sm font-medium tracking-[0.14em] uppercase">404</span>
      <h1 className="text-heading text-3xl sm:text-4xl">Page not found</h1>
      <p className="text-body max-w-sm">The page you're looking for doesn't exist or has moved.</p>
      <Button className="mt-2" onClick={() => window.history.back()}>
        Go back
      </Button>
      <Link to="/" className="text-accent hover:text-accent-hover text-sm">
        Return home
      </Link>
    </Container>
  );
}
