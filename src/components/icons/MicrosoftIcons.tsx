"use client";

import { cn } from "@/lib/utils";

interface IconProps {
  className?: string;
  size?: number;
}

// Power Apps Icon
export function PowerAppsIcon({ className, size = 48 }: IconProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      width={size}
      height={size}
      className={cn("transition-transform duration-300", className)}
      aria-label="Power Apps"
    >
      <defs>
        <linearGradient id="powerAppsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#742774" />
          <stop offset="100%" stopColor="#9B4F96" />
        </linearGradient>
      </defs>
      <rect width="96" height="96" rx="8" fill="url(#powerAppsGrad)" />
      <path
        d="M72 40L56 56L48 48L64 32L72 40ZM24 72L40 56L48 64L32 80L24 72ZM48 48L56 40L64 48L56 56L48 48Z"
        fill="white"
        fillOpacity="0.9"
      />
      <path
        d="M40 40L48 32L56 40L48 48L40 40ZM40 56L48 48L56 56L48 64L40 56Z"
        fill="white"
        fillOpacity="0.7"
      />
    </svg>
  );
}

// Power Automate Icon
export function PowerAutomateIcon({ className, size = 48 }: IconProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      width={size}
      height={size}
      className={cn("transition-transform duration-300", className)}
      aria-label="Power Automate"
    >
      <defs>
        <linearGradient id="powerAutomateGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0066FF" />
          <stop offset="100%" stopColor="#00A1FF" />
        </linearGradient>
      </defs>
      <rect width="96" height="96" rx="8" fill="url(#powerAutomateGrad)" />
      <path
        d="M24 32H40L56 48L40 64H24L40 48L24 32Z"
        fill="white"
        fillOpacity="0.9"
      />
      <path
        d="M40 32H56L72 48L56 64H40L56 48L40 32Z"
        fill="white"
        fillOpacity="0.7"
      />
    </svg>
  );
}

// Power BI Icon
export function PowerBIIcon({ className, size = 48 }: IconProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      width={size}
      height={size}
      className={cn("transition-transform duration-300", className)}
      aria-label="Power BI"
    >
      <defs>
        <linearGradient id="powerBIGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F2C811" />
          <stop offset="100%" stopColor="#E8A500" />
        </linearGradient>
      </defs>
      <rect width="96" height="96" rx="8" fill="url(#powerBIGrad)" />
      <rect x="24" y="56" width="12" height="16" rx="2" fill="white" fillOpacity="0.9" />
      <rect x="42" y="40" width="12" height="32" rx="2" fill="white" fillOpacity="0.9" />
      <rect x="60" y="24" width="12" height="48" rx="2" fill="white" fillOpacity="0.9" />
    </svg>
  );
}

// SharePoint Icon
export function SharePointIcon({ className, size = 48 }: IconProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      width={size}
      height={size}
      className={cn("transition-transform duration-300", className)}
      aria-label="SharePoint"
    >
      <defs>
        <linearGradient id="sharePointGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#038387" />
          <stop offset="100%" stopColor="#00A5A8" />
        </linearGradient>
      </defs>
      <rect width="96" height="96" rx="8" fill="url(#sharePointGrad)" />
      <circle cx="48" cy="36" r="16" fill="white" fillOpacity="0.9" />
      <circle cx="32" cy="60" r="12" fill="white" fillOpacity="0.7" />
      <circle cx="64" cy="60" r="12" fill="white" fillOpacity="0.7" />
    </svg>
  );
}

// Dataverse Icon
export function DataverseIcon({ className, size = 48 }: IconProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      width={size}
      height={size}
      className={cn("transition-transform duration-300", className)}
      aria-label="Dataverse"
    >
      <defs>
        <linearGradient id="dataverseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00A551" />
          <stop offset="100%" stopColor="#00C853" />
        </linearGradient>
      </defs>
      <rect width="96" height="96" rx="8" fill="url(#dataverseGrad)" />
      <ellipse cx="48" cy="32" rx="24" ry="10" fill="white" fillOpacity="0.9" />
      <path
        d="M24 32V48C24 53.5 34.7 58 48 58S72 53.5 72 48V32"
        stroke="white"
        strokeWidth="4"
        fill="none"
        strokeOpacity="0.7"
      />
      <path
        d="M24 48V64C24 69.5 34.7 74 48 74S72 69.5 72 64V48"
        stroke="white"
        strokeWidth="4"
        fill="none"
        strokeOpacity="0.5"
      />
    </svg>
  );
}

// Copilot Icon
export function CopilotIcon({ className, size = 48 }: IconProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      width={size}
      height={size}
      className={cn("transition-transform duration-300", className)}
      aria-label="Copilot"
    >
      <defs>
        <linearGradient id="copilotGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6264A7" />
          <stop offset="100%" stopColor="#8B8CD0" />
        </linearGradient>
      </defs>
      <rect width="96" height="96" rx="8" fill="url(#copilotGrad)" />
      <circle cx="36" cy="44" r="8" fill="white" fillOpacity="0.9" />
      <circle cx="60" cy="44" r="8" fill="white" fillOpacity="0.9" />
      <path
        d="M32 60C32 60 40 68 48 68S64 60 64 60"
        stroke="white"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        strokeOpacity="0.9"
      />
      <path
        d="M48 24L52 32H44L48 24Z"
        fill="white"
        fillOpacity="0.7"
      />
    </svg>
  );
}

// Icon component that renders the correct icon based on the name
export function ProductIcon({ 
  name, 
  className, 
  size = 48 
}: { 
  name: string; 
  className?: string; 
  size?: number;
}) {
  const icons: Record<string, React.ComponentType<IconProps>> = {
    "power-apps": PowerAppsIcon,
    "power-automate": PowerAutomateIcon,
    "power-bi": PowerBIIcon,
    "sharepoint": SharePointIcon,
    "dataverse": DataverseIcon,
    "copilot": CopilotIcon,
  };

  const IconComponent = icons[name];
  
  if (!IconComponent) {
    return null;
  }

  return <IconComponent className={className} size={size} />;
}
