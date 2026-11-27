import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiAlertCircle, FiArrowLeft, FiCheckCircle } from 'react-icons/fi';
import { authApi } from '../../api/auth.api';
import { Logo } from '../../components/shared/Logo';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: '', faydaId: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));

  const handleRegister = async (event) => {
    event.preventDefault();
    setError('');
    if (!form.fullName.trim()) return setError('Enter your full name.');
    if (!/^\d{12}$/.test(form.faydaId)) return setError('Fayda ID must be exactly 12 digits.');
    if (form.password.length < 8) return setError('Password must be at least 8 characters.');

    setIsLoading(true);
    try {
      await authApi.register({
        fullName: form.fullName.trim(),
        faydaId: form.faydaId,
        email: form.email.trim(),
        password: form.password,
        role: 'PATIENT',
      });
      setSuccess(true);
      window.setTimeout(() => navigate('/login'), 1500);
    } catch (requestError) {
      setError(requestError?.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-neutral-50 to-blue-100 flex items-center justify-center px-4 py-8">
      <section className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <div className="relative mb-8 flex justify-center">
          <Link to="/login" aria-label="Back to login" className="absolute left-0 top-0 rounded-lg p-2 hover:bg-neutral-100">
            <FiArrowLeft size={20} className="text-neutral-600" />
          </Link>
          <Logo size={56} variant="dark" />
        </div>
        <h1 className="mb-2 text-center text-2xl font-bold text-neutral-900">Create patient account</h1>
        <p className="mb-8 text-center text-sm text-neutral-600">Register to access your health information.</p>

        {error && <div role="alert" className="mb-6 flex gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"><FiAlertCircle size={18} />{error}</div>}
        {success && <div role="status" className="mb-6 flex gap-2 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700"><FiCheckCircle size={18} />Registration successful. Redirecting to login…</div>}

        <form onSubmit={handleRegister} className="space-y-4">
          <label className="block text-sm font-medium text-neutral-700">
            Full name
            <Input className="mt-2" value={form.fullName} onChange={update('fullName')} autoComplete="name" maxLength={255} required />
          </label>
          <label className="block text-sm font-medium text-neutral-700">
            Fayda ID
            <Input className="mt-2" inputMode="numeric" value={form.faydaId} onChange={(event) => setForm((current) => ({ ...current, faydaId: event.target.value.replace(/\D/g, '').slice(0, 12) }))} maxLength={12} required />
          </label>
          <label className="block text-sm font-medium text-neutral-700">
            Email address
            <Input className="mt-2" type="email" value={form.email} onChange={update('email')} autoComplete="email" maxLength={255} required />
          </label>
          <label className="block text-sm font-medium text-neutral-700">
            Password
            <Input className="mt-2" type="password" value={form.password} onChange={update('password')} autoComplete="new-password" minLength={8} required />
          </label>
          <Button type="submit" disabled={isLoading || success} className="mt-4 w-full bg-blue-600 font-semibold text-white hover:bg-blue-700">
            {isLoading ? 'Creating account…' : 'Register'}
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-neutral-600">
          Already have an account? <Link to="/login" className="font-semibold text-blue-600 hover:text-blue-700">Login</Link>
        </p>
      </section>
    </main>
  );
}

export default RegisterPage;
