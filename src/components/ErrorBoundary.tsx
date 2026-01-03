import { useRouteError, isRouteErrorResponse, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { AlertCircle, Home, RefreshCw } from 'lucide-react';

export function ErrorBoundary() {
  const error = useRouteError();
  const navigate = useNavigate();

  let errorMessage = 'An unexpected error occurred';
  let statusCode = 500;

  if (isRouteErrorResponse(error)) {
    statusCode = error.status;
    errorMessage = error.data?.message || error.statusText;
  } else if (error instanceof Error) {
    errorMessage = error.message;
  }

  const is404 = statusCode === 404;

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="max-w-md w-full px-4">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-destructive/10 mb-6">
            <AlertCircle className="w-8 h-8 text-destructive" />
          </div>
          <h1 className="text-4xl font-bold mb-4">
            {is404 ? 'Page Not Found' : 'Something went wrong'}
          </h1>
          <p className="text-muted-foreground mb-8">
            {is404
              ? "The page you're looking for doesn't exist or has been moved."
              : errorMessage}
          </p>
          <div className="flex gap-4 justify-center">
            <Button
              variant="outline"
              className="gap-2"
              onClick={() => navigate(-1)}
            >
              <RefreshCw className="w-4 h-4" />
              Go Back
            </Button>
            <Button
              className="gap-2"
              onClick={() => navigate('/')}
            >
              <Home className="w-4 h-4" />
              Home
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
