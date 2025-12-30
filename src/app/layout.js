import './globals.css';
import { AuthProvider } from '@/context/AuthContext';

export const metadata = {
    title: 'Smart Issue Board',
    description: 'Manage tasks efficiently with AI-powered similarity detection',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <AuthProvider>
                    {children}
                </AuthProvider>
            </body>
        </html>
    );
}
