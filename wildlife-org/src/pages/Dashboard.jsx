// src/pages/Dashboard.jsx
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import OrganisationList from '../components/OrganisationList';
import OrganisationForm from '../components/OrganisationForm';
import DashboardLayout from '../components/DashboardLayout';

const Dashboard = () => {
    const { user } = useAuth();

    const [organisations, setOrganisations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingOrg, setEditingOrg] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchOrganisations();
    }, []);

    const fetchOrganisations = async () => {
        try {
            setLoading(true);
            const response = await api.get('/organisations');
            setOrganisations(response.data);
        } catch (err) {
            console.error(err);
            setError('Failed to fetch organisations');
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (data) => {
        try {
            const response = await api.post('/organisations', data);
            setOrganisations(prev => [response.data.data, ...prev]); // ✅ FIX
            setShowForm(false);
            setError('');
        } catch (err) {
            console.error(err);
            throw err;
        }
    };

    const handleUpdate = async (slug, data) => {
        try {
            const response = await api.put(`/organisations/${slug}`, data);
            setOrganisations(prev =>
                prev.map(org =>
                    org.slug === slug ? response.data.data : org
                )
            );
            setEditingOrg(null);
            setShowForm(false);
            setError('');
        } catch (err) {
            console.error(err);
            throw err;
        }
    };

    const handleDelete = async (slug) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this organisation?'
        );

        if (!confirmDelete) return;

        try {
            await api.delete(`/organisations/${slug}`);
            setOrganisations(prev =>
                prev.filter(org => org.slug !== slug)
            );
        } catch (err) {
            console.error(err);
            setError('Failed to delete organisation');
        }
    };

    const handleEdit = (org) => {
        setEditingOrg(org);
        setShowForm(true);
    };

    const handleCancelForm = () => {
        setEditingOrg(null);
        setShowForm(false);
    };

    return (
        <DashboardLayout>
            <div className="space-y-6">

                {/* HEADER */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            Dashboard
                        </h1>
                        <p className="text-gray-600 mt-1">
                            Welcome back, {user?.name}!
                        </p>
                    </div>

                    <button
                        onClick={() => setShowForm(true)}
                        className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
                    >
                        + Add Organisation
                    </button>
                </div>

                {/* ERROR */}
                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
                        {error}
                    </div>
                )}

                {/* STATS */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white rounded-xl shadow p-6">
                        <p className="text-gray-600 text-sm">Total Organisations</p>
                        <p className="text-3xl font-bold text-gray-800 mt-1">
                            {organisations.length}
                        </p>
                    </div>

                    <div className="bg-white rounded-xl shadow p-6">
                        <p className="text-gray-600 text-sm">Your Organisations</p>
                        <p className="text-3xl font-bold text-gray-800 mt-1">
                            {
                                organisations.filter(
                                    org => org.user?.id === user?.id
                                ).length
                            }
                        </p>
                    </div>

                    <div className="bg-white rounded-xl shadow p-6">
                        <p className="text-gray-600 text-sm">Active Countries</p>
                        <p className="text-3xl font-bold text-gray-800 mt-1">
                            {new Set(organisations.map(org => org.country)).size}
                        </p>
                    </div>
                </div>

                {/* MODAL FORM */}
                {showForm && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                        <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                            <OrganisationForm
                                organisation={editingOrg}
                                onSubmit={editingOrg ? handleUpdate : handleCreate}
                                onCancel={handleCancelForm}
                            />
                        </div>
                    </div>
                )}

                {/* LIST */}
                {loading ? (
                    <div className="flex justify-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
                    </div>
                ) : (
                    <OrganisationList
                        organisations={organisations}
                        currentUserId={user?.id}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                )}
            </div>
        </DashboardLayout>
    );
};

export default Dashboard;
