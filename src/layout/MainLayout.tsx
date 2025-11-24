import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar'; // Importar el Sidebar

interface Props {
    children: React.ReactNode;
}

export const MainLayout = ({ children }: Props) => {
    return (
        <div className="flex"> {/* Usar flexbox para el diseño de layout */}
            <Sidebar /> {/* Añadir el Sidebar */}
            <div className="flex-1"> {/* Contenedor para Navbar y Main content */}
                <Navbar />
                <main className="container mx-auto p-4"> {/* Añadir padding para mejor espaciado */}
                    {children}
                </main>
            </div>
        </div>
    );
};