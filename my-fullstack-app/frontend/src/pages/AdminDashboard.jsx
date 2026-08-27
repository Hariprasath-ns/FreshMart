import { useState } from 'react';
import Navbar from '../components/Navbar';
import AdminUsersTab from '../components/AdminUsersTab';
import AdminProductsTab from '../components/AdminProductsTab';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('products');

    return (
        <div className="page-wrapper">
            <Navbar />
            <div className="admin-container">
                <div className="admin-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap' }}>
                    <div>
                        <h2>Admin Dashboard</h2>
                        <p>Manage store catalog and access permissions</p>
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem', background: '#f3f4f6', padding: '0.25rem', borderRadius: 'var(--fm-radius-sm)' }}>
                        <button
                            onClick={() => setActiveTab('products')}
                            style={{
                                padding: '0.5rem 1.25rem', border: 'none', borderRadius: '6px', fontWeight: 600, cursor: 'pointer',
                                background: activeTab === 'products' ? 'white' : 'transparent',
                                color: activeTab === 'products' ? 'var(--fm-green-dark)' : 'var(--fm-text-secondary)',
                                boxShadow: activeTab === 'products' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none'
                            }}
                        >
                            📦 Product Catalog
                        </button>
                        <button
                            onClick={() => setActiveTab('users')}
                            style={{
                                padding: '0.5rem 1.25rem', border: 'none', borderRadius: '6px', fontWeight: 600, cursor: 'pointer',
                                background: activeTab === 'users' ? 'white' : 'transparent',
                                color: activeTab === 'users' ? 'var(--fm-green-dark)' : 'var(--fm-text-secondary)',
                                boxShadow: activeTab === 'users' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none'
                            }}
                        >
                            👥 User Accounts
                        </button>
                    </div>
                </div>

                {activeTab === 'users' ? <AdminUsersTab /> : <AdminProductsTab />}
            </div>
        </div>
    );
};

export default AdminDashboard;
