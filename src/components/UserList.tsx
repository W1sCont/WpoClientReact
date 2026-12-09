import type { ViewState } from "../types/state";
import { useUsers } from "../hooks/useUsers";
import { UserRoleLabel } from "../types/types"
import "../style/userList.css";

interface UsersListProps {
    onNavigate: (view: ViewState) => void;
}

const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    if (Number.isNaN(date.getTime())) return dateStr;
    return date.toLocaleDateString("uk-UA", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

export const UserList = ({ onNavigate }: UsersListProps) => {
    const { data: users, isLoading, isError, error } = useUsers();


    if (isLoading) return <p>Завантаження...</p>;
    if (isError) return <p className="error-text">Помилка: {error.message}</p>;

    return (
        <section className="users-section">
            <div className="users-header">
                <div>
                    <h2 className="users-title">Список користувачів</h2>
                    <p className="users-subtitle">
                        Усього користувачів: {users?.length ?? 0}
                    </p>
                </div>

                <button
                    type="button"
                    className="add-user-btn"
                    onClick={() => onNavigate({ name: "users" })}
                    title="Додати користувача"
                >
                    + Додати користувача
                </button>
            </div>

            <div className="users-grid">
                {users?.map((user) => (
                    <article className="user-card" key={user.id}>
                        <div className="user-card-top">
                            <div className="user-avatar">
                                {user.name?.[0]?.toUpperCase()}
                                {user.surname?.[0]?.toUpperCase()}
                            </div>

                            <div className="user-main-info">
                                <h3 className="user-fullname">
                                    {user.name} {user.surname}
                                </h3>
                                <span className="user-login">@{user.login}</span>
                            </div>

                            <span
                                className={`status-pill ${user.isApproved ? "status-approved" : "status-pending"
                                    }`}
                            >
                                {user.isApproved ? "Підтверджений" : "Не підтверджений"}
                            </span>
                        </div>

                        <div className="user-details">
                            <div className="user-detail-row">
                                <span className="detail-label">Email</span>
                                <span className="detail-value">{user.email}</span>
                            </div>

                            <div className="user-detail-row">
                                <span className="detail-label">Роль</span>
                                <span className="role-badge">{UserRoleLabel[user.role]}</span>
                            </div>

                            <div className="user-detail-row">
                                <span className="detail-label">Реєстрація</span>
                                <span className="detail-value">{formatDate(user.createdAt)}</span>
                            </div>
                        </div>

                        <div className="action-buttons">
                            {/* Сюди зручно додавати кнопки редагування / підтвердження / видалення */}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
} 