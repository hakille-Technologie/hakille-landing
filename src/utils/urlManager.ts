export type RouteType = 
  | 'dashboard' 
  | 'projects' 
  | 'models' 
  | 'datasets' 
  | 'activity' 
  | 'settings' 
  | 'docs' 
  | 'support' 
  | 'community' 
  | 'api-keys' 
  | 'playground' 
  | 'profile' 
  | 'team' 
  | 'billing'
  | 'cloud'
  | 'cloud-providers'
  | 'cloud-providers-aws'
  | 'cloud-providers-gcp'
  | 'cloud-providers-azure'
  | 'cloud-training'
  | 'cloud-training-new'
  | 'cloud-training-active'
  | 'cloud-training-history'
  | 'cloud-settings'
  | 'cloud-compute'
  | 'cloud-storage';

interface RouteConfig {
  path: string;
  requiresOrg?: boolean;
}

export const ROUTES: Record<RouteType, RouteConfig> = {
  dashboard: { path: '/app/dashboard' },
  projects: { path: '/app/projects' },
  models: { path: '/app/models' },
  datasets: { path: '/app/datasets' },
  playground: { path: '/app/playground' },
  'api-keys': { path: '/app/api-keys' },
  activity: { path: '/app/activity' },
  settings: { path: '/app/settings' },
  profile: { path: '/app/profile' },
  team: { path: '/app/team' },
  billing: { path: '/app/billing' },
  docs: { path: 'docs' },
  support: { path: 'support' },
  community: { path: 'community' },
  // Cloud routes
  cloud: { path: '/app/cloud' },
  'cloud-providers': { path: '/app/cloud/providers' },
  'cloud-providers-aws': { path: '/app/cloud/providers/aws' },
  'cloud-providers-gcp': { path: '/app/cloud/providers/gcp' },
  'cloud-providers-azure': { path: '/app/cloud/providers/azure' },
  'cloud-training': { path: '/app/cloud/training' },
  'cloud-training-new': { path: '/app/cloud/training/new' },
  'cloud-training-active': { path: '/app/cloud/training/active' },
  'cloud-training-history': { path: '/app/cloud/training/history' },
  'cloud-settings': { path: '/app/cloud/settings' },
  'cloud-compute': { path: '/app/cloud/compute' },
  'cloud-storage': { path: '/app/cloud/storage' },
};

export class UrlManager {
  private static ORG_PREFIX = 'org';

  static createOrgUrl(orgId: string, route: RouteType, ...params: string[]): string {
    const baseRoute = ROUTES[route];
    if (!baseRoute) {
      throw new Error(`Invalid route: ${route}`);
    }

    const path = baseRoute.path.startsWith('/app/') 
      ? baseRoute.path.replace('/app/', `/app/${this.ORG_PREFIX}/${orgId}/`)
      : `/${this.ORG_PREFIX}/${orgId}/${baseRoute.path}`;

    const additionalPath = params.length > 0 ? `/${params.join('/')}` : '';
    return path + additionalPath;
  }

  static createPersonalUrl(route: RouteType, ...params: string[]): string {
    const baseRoute = ROUTES[route];
    if (!baseRoute) {
      throw new Error(`Invalid route: ${route}`);
    }
    const additionalPath = params.length > 0 ? `/${params.join('/')}` : '';
    return baseRoute.path + additionalPath;
  }

  static getCurrentRoute(): RouteType | null {
    const path = window.location.pathname;
    const segments = path.split('/').filter(Boolean);
    
    // Ignorer le préfixe org et l'ID si présent
    const startIndex = segments[0] === this.ORG_PREFIX ? 2 : 0;
    const routePath = '/' + segments.slice(startIndex).join('/');
    
    return Object.entries(ROUTES).find(
      ([_, config]) => routePath.startsWith(config.path)
    )?.[0] as RouteType | null;
  }

  static isOrgUrl(path: string): boolean {
    return path.startsWith(`/${this.ORG_PREFIX}/`);
  }

  static extractOrgId(path: string): string | null {
    if (!this.isOrgUrl(path)) return null;
    const segments = path.split('/').filter(Boolean);
    return segments[1] || null;
  }

  static stripOrgPrefix(path: string): string {
    return path.replace(new RegExp(`^/${this.ORG_PREFIX}/[^/]+`), '');
  }

  private static isOrgId(segment: string): boolean {
    // Ajoutez ici votre logique de validation d'ID d'organisation
    return segment.length === 24; // Par exemple, si vous utilisez des ID MongoDB
  }
}
