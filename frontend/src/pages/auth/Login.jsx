import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';
import AuthCard from '../../components/AuthCard';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { LayoutDashboard } from 'lucide-react';

const schema = Yup.object({
  email: Yup.string().email('Invalid email').required('Email required'),
  password: Yup.string().required('Password required'),
});

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState('');

  const handleSubmit = async (values) => {
    setError('');
    try {
      await login(values.email, values.password);
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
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
        <h2 className="text-4xl xl:text-5xl font-bold text-text-primary leading-tight mb-4">Ship faster with a clean dashboard.</h2>
        <p className="text-lg text-text-muted max-w-md">Secure, scalable task management. Sign in to access your workspace.</p>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12">
        <AuthCard title="Welcome back" subtitle="Sign in to your account">
          {error && <div className="mb-4 rounded-xl bg-error/10 border border-error/30 px-4 py-3 text-sm text-error">{error}</div>}
          <Formik initialValues={{ email: '', password: '' }} validationSchema={schema} onSubmit={handleSubmit}>
            {({ errors, touched, isSubmitting }) => (
              <Form className="space-y-4">
                <Field name="email" as={Input} label="Email" type="email" placeholder="you@example.com" error={touched.email && errors.email} />
                <Field name="password" as={Input} label="Password" type="password" placeholder="••••••••" error={touched.password && errors.password} />
                <Button type="submit" variant="primary" className="w-full" loading={isSubmitting} disabled={isSubmitting}>Sign in</Button>
              </Form>
            )}
          </Formik>
          <p className="mt-6 text-center text-sm text-text-muted">
            Don't have an account? <Link to="/register" className="font-medium text-primary hover:text-primary/80">Register</Link>
          </p>
        </AuthCard>
      </div>
    </div>
  );
}
