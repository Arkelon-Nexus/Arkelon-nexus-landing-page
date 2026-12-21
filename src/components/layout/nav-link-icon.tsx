import { PhoneCall } from 'lucide-react';

import type { NavLink } from '@/types/navigation';

/** Optional leading icon for a main-navigation link (e.g. the phone on Contact Us). */
export function NavLinkIcon({ icon }: { icon: NavLink['icon'] }) {
  if (icon !== 'phone') return null;
  return <PhoneCall aria-hidden="true" className="size-4 shrink-0 3xl:size-5" />;
}
