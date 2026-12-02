
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../../service/Api';
import { routes } from '../../routes/Routes';

export const Users = () => {
    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    const filteredUsers = users.filter(({ attributes }) => {
        const name = attributes.fullName ?? '';
        const email = attributes.email ?? '';
        return `${name} ${email}`.toLowerCase().includes(search.toLowerCase());
    });

    useEffect(() => {
        api.get('/user/list').then((response)=>{
            setUsers(response.data.users);
        }).catch((error)=>{
            console.error('Unable to fetch users:', error);
        }).finally(()=>setLoading(false));
    }, []);

    return (
        <div className="container-fluid pb-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
                <div>
                    <h4 className="fw-semibold mb-1">Users</h4>
                    <p className="text-secondary mb-0">
                        Select a user to manage their role assignments.
                    </p>
                </div>

                <span className="badge bg-light text-dark border rounded-pill px-3 py-2">
                    {users.length} Users
                </span>
            </div>

            <div className="row align-items-center g-3 mb-4">
                <div className="col-md-6 col-lg-5">
                    <div className="input-group">
                        <span className="input-group-text bg-light border-end-0">
                            <i className="bi bi-search text-secondary" />
                        </span>
                        <input
                            type="search"
                            className="form-control bg-light border-start-0"
                            placeholder="Search users by name or email..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="text-center py-5">
                    <div className="spinner-border spinner-border-sm text-primary" />
                    <p className="text-secondary small mt-2 mb-0">
                        Loading users...
                    </p>
                </div>
            ) : filteredUsers.length ? (
                <div className="list-group list-group-flush">
                    {filteredUsers.map((user) => (
                        <Link
                            to={routes.accessControl.absolute().roles(user.id)}
                            className="list-group-item list-group-item-action p-2 border-bottom"
                            key={user.id}
                        >
                            <div className="d-flex align-items-center gap-3">
                                <div
                                    className="rounded-circle bg-light text-primary d-flex align-items-center justify-content-center flex-shrink-0"
                                    style={{ width: 42, height: 42 }}
                                >
                                    <i className="bi bi-person fs-5" />
                                </div>
                                <div className="flex-grow-1 min-width-0 text-start">
                                    <div className="fw-semibold text-dark">{user.attributes.fullName}</div>
                                    <div className="small text-secondary">{user.attributes.email}</div>
                                </div>
                                <i className="bi bi-chevron-right text-secondary" />
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="text-center py-5">
                    <i className="bi bi-people fs-2 text-secondary" />
                    <h6 className="mt-3 mb-1">No users found</h6>
                    <p className="text-secondary small mb-0">
                        {search
                            ? 'Try a different search.'
                            : 'There are no users to display.'}
                    </p>
                </div>
            )}
        </div>
    );
};
