import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom'; // Import NavLink and useNavigate
import { useAuth } from '../../modules/auth/context/AuthContext'; // Import useAuth

export const Sidebar: React.FC = () => {
    const navigate = useNavigate();
    const { logout } = useAuth(); // Get logout function from AuthContext

    const handleLogout = () => {
        logout(); // Call the logout function
        navigate('/login'); // Redirect to login page after logout
    };

    const menuItems = [
        { name: 'Dashboard', icon: '📊', path: '/dashboard' },
        { name: 'Clientes', icon: '👥', path: '/clientes' },
        { name: 'Empresas', icon: '🏢', path: '/empresas' },
        { name: 'Interacciones', icon: '💬', path: '/interacciones' },
        { name: 'Campañas', icon: '📧', path: '/campanas' },
        { name: 'Configuración', icon: '⚙️', path: '/configuracion' },
        { name: 'Usuarios / Roles', icon: '🔑', path: '/usuarios-roles' },
    ];

    return (
        <aside className="w-64 bg-gray-800 text-white min-h-screen p-4">
            <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
            <nav>
                <ul>
                    {menuItems.map((item) => (
                        <li key={item.name} className="mb-2">
                            <NavLink
                                to={item.path}
                                className={({ isActive }) =>
                                    `flex items-center p-2 rounded-md ${
                                        isActive ? 'bg-gray-700 text-white' : 'text-gray-200 hover:bg-gray-700'
                                    }`
                                }
                            >
                                <span className="mr-3 text-lg">{item.icon}</span>
                                {item.name}
                            </NavLink>
                        </li>
                    ))}
                    <li className="mt-6"> {/* Separador para Cerrar sesión */}
                        <button
                            onClick={handleLogout}
                            className="flex items-center p-2 text-gray-200 hover:bg-red-700 rounded-md w-full text-left"
                        >
                            <span className="mr-3 text-lg">🚪</span>
                            Cerrar sesión
                        </button>
                    </li>
                </ul>
            </nav>
        </aside>
    );
};

