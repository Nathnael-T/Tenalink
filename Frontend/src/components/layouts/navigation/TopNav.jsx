import { Menu, ShieldCheck } from 'lucide-react';
import { ROLES } from '../../../constants/roles';

const roleNames = {
  [ROLES.DOCTOR]: 'Doctor',
  [ROLES.PATIENT]: 'Patient',
  [ROLES.HOSPITAL_ADMIN]: 'Hospital Admin',
  [ROLES.SUPER_ADMIN]: 'Platform Admin',
};

export function TopNav({ role, onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-4 px-4 sm:px-6 lg:px-8">
        <button type="button" onClick={onMenuClick} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden" aria-label="Open navigation">
          <Menu size={22} />
        </button>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">{roleNames[role]}</p>
          <h1 className="truncate text-lg font-bold text-slate-950">TenaLink</h1>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700">
          <ShieldCheck size={16} />
          <span>{roleNames[role]}</span>
        </div>
      </div>
    </header>
  );
}
