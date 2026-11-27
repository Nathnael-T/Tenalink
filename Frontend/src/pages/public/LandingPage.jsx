import { ArrowRight, ClipboardList, HeartPulse, ShieldCheck, Stethoscope } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from '../../components/shared/Logo';

const benefits = [
  {
    icon: ClipboardList,
    title: 'A clearer patient view',
    description: 'Review profile details, medical history, and prescription information linked to your account.',
  },
  {
    icon: Stethoscope,
    title: 'A focused provider workspace',
    description: 'Healthcare providers can use the tools available to their account and role.',
  },
  {
    icon: ShieldCheck,
    title: 'Access handled by the backend',
    description: 'TenaLink checks sign-in and permissions through its dedicated backend API.',
  },
];

export function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-950">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <Link to="/" className="flex items-center gap-3" aria-label="TenaLink home">
          <Logo size={40} variant="dark" />
          <span className="text-xl font-bold tracking-tight">TenaLink</span>
        </Link>
        <nav className="flex items-center gap-3" aria-label="Account navigation">
          <Link to="/login" className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
            Sign In
          </Link>
          <Link to="/register" className="rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800">
            Create Account
          </Link>
        </nav>
      </header>

      <section className="relative isolate border-y border-blue-100 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-sm font-semibold text-blue-800 shadow-sm">
              <HeartPulse size={17} aria-hidden="true" />
              Your health information, in one place
            </span>
            <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              A clearer way to keep up with your care.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              TenaLink helps patients review their health information and gives healthcare providers a focused, role-based workspace.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/register" className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3.5 font-semibold text-white shadow-md shadow-blue-900/10 transition hover:bg-blue-800">
                Create your account <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/login" className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-800 transition hover:border-blue-200 hover:bg-blue-50">
                Sign in
              </Link>
            </div>
            <p className="mt-4 text-sm text-slate-500">Your available tools depend on your account role.</p>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-blue-200/30 blur-2xl" aria-hidden="true" />
            <div className="relative rounded-[2rem] border border-blue-100 bg-white p-6 shadow-xl shadow-blue-950/5 sm:p-8">
              <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
                <div className="rounded-2xl bg-blue-50 p-3 text-blue-700"><HeartPulse size={26} aria-hidden="true" /></div>
                <div>
                  <p className="text-sm font-medium text-slate-500">TenaLink</p>
                  <h2 className="text-lg font-bold text-slate-950">Care, organized</h2>
                </div>
              </div>
              <div className="space-y-4 pt-6">
                {benefits.slice(0, 2).map(({ icon: Icon, title, description }) => (
                  <div key={title} className="flex gap-4 rounded-2xl bg-slate-50 p-4">
                    <div className="mt-0.5 shrink-0 rounded-xl bg-white p-2.5 text-blue-700 shadow-sm"><Icon size={20} aria-hidden="true" /></div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{title}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs leading-5 text-slate-500">TenaLink is an evolving MVP. It does not replace professional medical advice or emergency care.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-700">Built for care teams and patients</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Useful information, easier to find.</h2>
          <p className="mt-4 leading-7 text-slate-600">TenaLink brings account-linked health information into a straightforward experience, with permissions enforced by the backend.</p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {benefits.map(({ icon: Icon, title, description }) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="inline-flex rounded-xl bg-blue-50 p-3 text-blue-700"><Icon size={22} aria-hidden="true" /></div>
              <h3 className="mt-5 text-lg font-bold text-slate-950">{title}</h3>
              <p className="mt-2 leading-7 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} TenaLink</p>
          <nav className="flex gap-5" aria-label="Legal information">
            <Link to="/privacy" className="hover:text-blue-700">Privacy information</Link>
            <Link to="/terms" className="hover:text-blue-700">Service information</Link>
          </nav>
        </div>
      </footer>
    </main>
  );
}

export default LandingPage;
