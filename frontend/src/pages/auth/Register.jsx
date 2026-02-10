import { Link, useNavigate } from 'react-router-dom';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';
import AuthCard from '../../components/AuthCard';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { LayoutDashboard, CheckCircle } from 'lucide-react';
import { clsx } from 'clsx';

const schema = Yup.object({
  name: Yup.string().trim().required('Name required'),
  email: Yup.string().email('Invalid email').required('Email required'),
  password: Yup.string()
    .min(6, 'At least 6 characters')
    .matches(/[A-Z]/, 'Add one uppercase letter')
    .matches(/[a-z]/, 'Add one lowercase letter')
    .matches(/[0-9]/, 'Add one number')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Confirm password'),
});

function PasswordStrength({ password }) {
  if (!password) return null;
  const checks = [
    { ok: password.length >= 6, label: '6+ chars' },
    { ok: /[A-Z]/.test(password), label: 'Uppercase' },
    { ok: /[a-z]/.test(password), label: 'Lowercase' },
    { ok: /[0-9]/.test(password), label: 'Number' },
  ];
  const strength = checks.filter(c => c.ok).length;

  return (
    <div className="mt-1.5 space-y-1">
      <div className="flex gap-1">
        {[1,2,3,4].map(i => <div key={i} className={clsx('h-1 flex-1 rounded-full', i <= strength ? 'bg-success' : 'bg-white/10')} />)}
      </div>
      <div className="flex flex-wrap gap-x-2 gap-y-0.5 text-xs text-text-muted">
        {checks.map(({ ok, label }) => <span key={label} className={clsx(ok && 'text-success')}>{ok && <CheckCircle className="inline w-3.5 h-3.5 mr-1" />}{label}</span>)}
      </div>
    </div>
  );
}

export default function Register() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (values) => {
    setError('');
    try {
      await registerUser(values.name, values.email, values.password);
      setSuccess(true);
      setTimeout(() => navigate('/dashboard', { replace: true }), 800);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex bg-background bg-gradient-auth">
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-center px-12 xl:px-20">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
            <LayoutDashboard className="w-7 h-7 text-white" />
          </div>
          <span className="text-2xl font-bold text-text-primary">TaskFlow</span>
        </div>
        <h2 className="text-4xl xl:text-5xl font-bold text-text-primary leading-tight mb-4">
          One workspace for all your tasks.
        </h2>
        <p className="text-lg text-text-muted max-w-md">
          Join and get a secure, scalable dashboard. Create an account in seconds.
        </p>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12">
        <AuthCard title="Create account" subtitle="Get started with TaskFlow">
          {success && (
            <div className="mb-4 rounded-xl bg-success/10 border border-success/30 px-4 py-3 text-sm text-success flex items-center gap-2 animate-fade-in">
              <CheckCircle className="w-5 h-5 shrink-0" />
              Account created. Redirecting...
            </div>
          )}
          {error && (
            <div className="mb-4 rounded-xl bg-error/10 border border-error/30 px-4 py-3 text-sm text-error">
              {error}
            </div>
          )}
          {!success && (
            <Formik
              initialValues={{ name: '', email: '', password: '', confirmPassword: '' }}
              validationSchema={schema}
              onSubmit={handleSubmit}
            >
              {({ errors, touched, isSubmitting, values }) => (
                <Form className="space-y-4">
                  <Field name="name" as={Input} label="Name" type="text" autoComplete="name" placeholder="Your name" error={touched.name && errors.name} />
                  <Field name="email" as={Input} label="Email" type="email" autoComplete="email" placeholder="you@example.com" error={touched.email && errors.email} />
                  <div>
                    <Field name="password" as={Input} label="Password" type="password" autoComplete="new-password" placeholder="••••••••" error={touched.password && errors.password} />
                    <PasswordStrength password={values.password} />
                  </div>
                  <Field name="confirmPassword" as={Input} label="Confirm password" type="password" autoComplete="new-password" placeholder="••••••••" error={touched.confirmPassword && errors.confirmPassword} />
                  <Button type="submit" variant="primary" className="w-full" loading={isSubmitting} disabled={isSubmitting}>
                    Sign up
                  </Button>
                </Form>
              )}
            </Formik>
          )}
          {!success && (
            <p className="mt-6 text-center text-sm text-text-muted">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-primary hover:text-primary/80">
                Sign in
              </Link>
            </p>
          )}
        </AuthCard>
      </div>
    </div>
  );
}
