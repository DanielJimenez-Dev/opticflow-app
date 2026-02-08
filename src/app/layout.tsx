import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'OpticFlow 2026',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="es">
            {/* Agregamos una clase de fondo negro directo aquí para probar */}
            <body className="bg-black antialiased">{children}</body>
        </html>
    );
}