'use client';

import { useState } from 'react';
import { authService, RegisterData } from '../../services/authService';
import Input from '../common/Input';
import Button from '../common/Button';
import Alert from '../common/Alert';
import { useRouter } from 'next/navigation';
import { User, Mail, Lock } from 'lucide-react';

interface RegisterFormData {
  name: string;
  last_name: string;
  email: string;
  alias: string;
  password: string;
  password_confirm: string;
}

interface FormErrors {
  name?: string;
  last_name?: string;
  email?: string;
  alias?: string;
  password?: string;
  password_confirm?: string;
  general?: string;
}

export default function RegisterForm() {
  const router = useRouter();

  const handleSuccess = () => {
    router.push('/dashboard');
  };

  const handleLoginClick = () => {
    router.push('/login');
  };
  const [formData, setFormData] = useState<RegisterFormData>({
    name: '',
    last_name: '',
    email: '',
    alias: '',
    password: '',
    password_confirm: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }

    if (!formData.last_name.trim()) {
      newErrors.last_name = 'El apellido es requerido';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El correo es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'El correo no es válido';
    }

    if (!formData.alias.trim()) {
      newErrors.alias = 'El alias es requerido';
    }

    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    if (!formData.password_confirm) {
      newErrors.password_confirm = 'La confirmación de contraseña es requerida';
    } else if (formData.password !== formData.password_confirm) {
      newErrors.password_confirm = 'Las contraseñas no coinciden';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const registerData: RegisterData = {
        name: `${formData.name} ${formData.last_name}`,
        email: formData.email,
        password: formData.password
      };

      const response = await authService.register(registerData);
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
      handleSuccess();
    } catch (err: any) {
      setErrors({
        general: err.response?.data?.message || 'Error al registrar usuario'
      });
    } finally {
      setLoading(false);
    }
  };

  const updateField = (field: keyof RegisterFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Crear Cuenta
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="text"
            label="Nombre"
            placeholder="Juan"
            value={formData.name}
            onChange={(value) => updateField('name', value)}
            required
            error={errors.name}
          />

          <Input
            type="text"
            label="Apellido"
            placeholder="Pérez"
            value={formData.last_name}
            onChange={(value) => updateField('last_name', value)}
            required
            error={errors.last_name}
          />

          <Input
            type="email"
            label="Correo Electrónico"
            placeholder="tu@email.com"
            value={formData.email}
            onChange={(value) => updateField('email', value)}
            required
            icon={<Mail className="w-5 h-5" />}
            error={errors.email}
          />

          <Input
            type="text"
            label="Alias"
            placeholder="juanperez123"
            value={formData.alias}
            onChange={(value) => updateField('alias', value)}
            required
            icon={<User className="w-5 h-5" />}
            error={errors.alias}
          />

          <Input
            type="password"
            label="Contraseña"
            placeholder="••••••••"
            value={formData.password}
            onChange={(value) => updateField('password', value)}
            required
            minLength={6}
            showPasswordToggle
            icon={<Lock className="w-5 h-5" />}
            error={errors.password}
          />

          <Input
            type="password"
            label="Confirmar Contraseña"
            placeholder="••••••••"
            value={formData.password_confirm}
            onChange={(value) => updateField('password_confirm', value)}
            required
            minLength={6}
            showPasswordToggle
            icon={<Lock className="w-5 h-5" />}
            error={errors.password_confirm}
          />

          {errors.general && (
            <Alert type="error">
              {errors.general}
            </Alert>
          )}

          <Button
            type="submit"
            disabled={loading}
            loading={loading}
            loadingText="Registrando..."
            className="w-full"
          >
            Crear Cuenta
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            ¿Ya tienes una cuenta?{' '}
            <button
              onClick={handleLoginClick}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Inicia sesión
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
