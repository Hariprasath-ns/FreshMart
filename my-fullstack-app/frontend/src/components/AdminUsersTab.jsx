import { useState, useEffect } from 'react';
import { getAllUsers, createUser, deleteUser } from '../services/adminService';
import { useAuth } from '../context/AuthContext';

const AdminUsersTab = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user: currentUser } = useAuth();
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [msg, setMsg] = useState({ type: '', text: '' });

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const data = await getAllUsers();
            setUsers(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        setMsg({ type: '', text: '' });
        try {
            await createUser(formData);
            setMsg({ type: 'success', text: 'User created successfully!' });
            setFormData({ name: '', email: '', password: '' });
            fetchUsers();
            setTimeout(() => setMsg({ type: '', text: '' }), 3000);
        } catch (err) {
            setMsg({ type: 'error', text: err.response?.data?.message || 'Failed to create user' });
        }
    };

    const handleDelete = async (id, isSelf) => {
        if (isSelf) return alert("You cannot delete yourself!");
        if (!window.confirm("Are you sure you want to delete this user?")) return;

        try {
            await deleteUser(id);
            fetchUsers();
        } catch (err) {
            alert('Failed to delete user');
        }
    };

    return (
        <div className="admin-grid">
            <div className="admin-card">
                <h3>Create New User</h3>
                {msg.text && (
                    <div className={`admin-alert ${msg.type === 'error' ? 'alert-error' : 'alert-success'}`}>
                        {msg.text}
                    </div>
                )}
                <form onSubmit={handleCreate} className="fm-form mt-3">
                    <div className="fm-form-group">
                        <label>Name</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                    </div>
                    <div className="fm-form-group">
                        <label>Email Address</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                    </div>
                    <div className="fm-form-group">
                        <label>Temporary Password</label>
                        <input type="password" name="password" value={formData.password} onChange={handleChange} required />
                    </div>
                    <button type="submit" className="btn-fm-submit">Create User</button>
                </form>
            </div>

            <div className="admin-card">
                <h3>Registered Users ({users.length})</h3>
                {loading ? (
                    <p>Loading users...</p>
                ) : (
                    <div className="table-responsive">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(u => (
                                    <tr key={u.id}>
                                        <td>{u.id}</td>
                                        <td>{u.name}</td>
                                        <td>{u.email}</td>
                                        <td>
                                            <span className={`role-badge ${u.role === 'ADMIN' ? 'role-admin' : 'role-user'}`}>
                                                {u.role}
                                            </span>
                                        </td>
                                        <td>
                                            <button
                                                className="btn-delete"
                                                onClick={() => handleDelete(u.id, u.id === currentUser.id)}
                                                disabled={u.id === currentUser.id}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminUsersTab;
