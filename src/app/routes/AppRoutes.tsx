import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '../../layout/MainLayout';
import { Dashboard } from '../../modules/dashboard/pages/Dashboard';
import { LoginPage } from '../../modules/auth/pages/LoginPage';
import { ProtectedRoute } from './ProtectedRoute';
import { useAuth } from '../../modules/auth/context/AuthContext';
import { ClientesPage } from '../../pages/ClientesPage';
import { EmpresasPage } from '../../pages/EmpresasPage';
import { InteraccionesPage } from '../../pages/InteraccionesPage';
import { CampanasPage } from '../../pages/CampanasPage';
import { ConfiguracionPage } from '../../pages/ConfiguracionPage';
import { UsuariosRolesPage } from '../../pages/UsuariosRolesPage';

export function AppRoutes() {
  const { token } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route 
          path="/" 
          element={token ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} 
        />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<MainLayout><Dashboard /></MainLayout>} />
          <Route path="/clientes" element={<MainLayout><ClientesPage /></MainLayout>} />
          <Route path="/empresas" element={<MainLayout><EmpresasPage /></MainLayout>} />
          <Route path="/interacciones" element={<MainLayout><InteraccionesPage /></MainLayout>} />
          <Route path="/campanas" element={<MainLayout><CampanasPage /></MainLayout>} />
          <Route path="/configuracion" element={<MainLayout><ConfiguracionPage /></MainLayout>} />
          <Route path="/usuarios-roles" element={<MainLayout><UsuariosRolesPage /></MainLayout>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}