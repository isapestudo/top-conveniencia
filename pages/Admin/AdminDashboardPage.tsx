
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboardPage: React.FC = () => {
    const navigate = useNavigate();

    useEffect(() => {
        // Redireciona para o novo perfil unificado
        navigate('/profile', { replace: true });
    }, [navigate]);

    return (
        <div className="flex items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-brand-purple border-t-transparent rounded-full animate-spin"></div>
        </div>
    );
};

export default AdminDashboardPage;
