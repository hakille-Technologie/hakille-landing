import { ChevronRightIcon } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center space-x-1 text-sm text-muted-foreground">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        
        return (
          <div key={item.href} className="flex items-center">
            {index > 0 && (
              <ChevronRightIcon className="h-4 w-4 mx-1 text-muted-foreground/50" />
            )}
            
            {isLast ? (
              <span className="font-medium text-foreground">
                {item.label}
              </span>
            ) : (
              <a
                href={item.href}
                className="hover:text-foreground transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  // Handle navigation here
                  window.history.pushState({}, "", item.href);
                }}
              >
                {item.label}
              </a>
            )}
          </div>
        );
      })}
    </nav>
  );
}
