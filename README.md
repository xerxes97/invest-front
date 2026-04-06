# FinanceApp - Gestión de Finanzas Personales

Una aplicación web moderna para gestionar tus finanzas personales, construida con Next.js, React y TypeScript.

## 🚀 Características

- **Autenticación de Usuarios**: Login y registro seguro
- **Dashboard Principal**: Vista general de finanzas con gráficos interactivos
- **Gestión de Cuentas**: Agrega y administra múltiples cuentas bancarias
- **Perfil de Usuario**: Personaliza tu información y configuración
- **Diseño Responsivo**: Funciona perfectamente en móviles y desktop
- **Interfaz Moderna**: Construida con Tailwind CSS y componentes elegantes

## 🛠️ Tecnologías

- **Frontend**: Next.js 16, React 19, TypeScript
- **Estilos**: Tailwind CSS
- **Iconos**: Lucide React
- **Gráficos**: Recharts
- **HTTP Client**: Axios
- **Estado**: React Hooks

## 📋 Requisitos Previos

- Node.js 18+ 
- npm o yarn

## 🚀 Instalación

1. Clona el repositorio:
```bash
git clone <repository-url>
cd expense_home
```

2. Instala las dependencias:
```bash
npm install
```

3. Configura las variables de entorno:
```bash
cp .env.example .env.local
```

Edita `.env.local` con tu configuración:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

4. Inicia el servidor de desarrollo:
```bash
npm run dev
```

5. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📁 Estructura del Proyecto

```
app/
├── components/
│   ├── auth/          # Componentes de autenticación
│   ├── layout/        # Layout principal y navegación
│   └── ui/            # Componentes UI reutilizables
├── pages/
│   ├── login/         # Página de login
│   ├── register/      # Página de registro
│   ├── dashboard/     # Dashboard principal
│   ├── accounts/      # Gestión de cuentas
│   └── profile/       # Perfil de usuario
├── services/
│   ├── api.ts         # Configuración de Axios
│   ├── authService.ts # Servicios de autenticación
│   └── accountService.ts # Servicios de cuentas
└── layout.tsx         # Layout principal
```

## 🔐 Backend

Esta aplicación está diseñada para conectarse a un backend externo. Las APIs esperadas son:

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrar usuario
- `GET /api/auth/me` - Obtener usuario actual

### Cuentas
- `GET /api/accounts` - Listar cuentas
- `POST /api/accounts` - Crear cuenta
- `PUT /api/accounts/:id` - Actualizar cuenta
- `DELETE /api/accounts/:id` - Eliminar cuenta

## 🎨 Componentes Principales

### LoginForm
Formulario de inicio de sesión con validación y manejo de errores.

### Dashboard
Vista principal con:
- Estadísticas financieras
- Gráficos de tendencias
- Lista de cuentas recientes

### AccountList
Gestión completa de cuentas bancarias con CRUD operations.

### UserProfile
Perfil de usuario editable con configuración adicional.

## 🚀 Despliegue

### Vercel (Recomendado)
```bash
npm run build
vercel --prod
```

### Docker
```bash
docker build -t finance-app .
docker run -p 3000:3000 finance-app
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una feature branch (`git checkout -b feature/amazing-feature`)
3. Commit tus cambios (`git commit -m 'Add amazing feature'`)
4. Push a la branch (`git push origin feature/amazing-feature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 🆘 Ayuda

Si tienes algún problema o sugerencia, por favor abre un issue en el repositorio.

---

**FinanceApp** - Tu solución para gestionar finanzas personales de forma simple y eficiente.
