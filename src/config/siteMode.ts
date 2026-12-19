/**
 * Temporary pre-launch switch for www.growurdhan.com.
 * Set MAINTENANCE_COMING_SOON_MODE to true to show the temporary maintenance / coming-soon page,
 * or false to serve the full live product website.
 */
export const MAINTENANCE_COMING_SOON_MODE = false;

export type SiteViewMode = 'coming-soon' | 'live';

/**
 * Resolves whether to display the temporary Coming Soon / Maintenance page
 * or the full product site. Supports `?preview=live` for internal owner review
 * before public launch.
 */
export function resolveSiteMode(
  search: string,
  defaultComingSoon: boolean = MAINTENANCE_COMING_SOON_MODE
): SiteViewMode {
  const params = new URLSearchParams(search);
  const preview = params.get('preview')?.trim().toLowerCase();
  if (preview === 'live') {
    return 'live';
  }
  if (preview === 'maintenance' || preview === 'coming-soon') {
    return 'coming-soon';
  }
  return defaultComingSoon ? 'coming-soon' : 'live';
}
