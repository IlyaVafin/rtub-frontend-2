import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { userContext } from "../App";
import { $fetch } from "../api/api";

export default function Header() {
    const { user, setUser } = useContext(userContext)
    const navigate = useNavigate()
    const [name, setName] = useState('')
    useEffect(() => {
        if (!user) return;
        async function getUser() {
            const res = await $fetch('me', "GET")
            if (!res.error) {
                setName(res.data.profile.nickname)
            }
        }
        getUser()
    }, [])
    async function logout() {
        const res = $fetch('logout', "GET")
        if (!res.error) {
            localStorage.removeItem('token')
            navigate('/')
            setUser(false)
        }
    }
    return (
        <>
            <nav className="navbar navbar-expand-lg fixed-top">
                <div className="container">
                    <div className="align-items-center w-100 d-flex justify-content-between gap-xxl-4" id="navbarNav">
                        <Link to="/" className="sidebar-brand">
                            <h2>R<span className="brand-accent">Tub</span></h2>
                        </Link>

                        {!user && (
                            <div className="d-flex align-items-center" id="auth-buttons">
                                <Link to="/login" className="btn btn-outline-primary me-2">
                                    Войти
                                </Link>
                                <Link to="/register" className="btn btn-primary">
                                    Регистрация
                                </Link>
                            </div>
                        )}

                        {user && (
                            <div className="d-flex align-items-center" id="user-menu" style={{ display: 'none !important' }}>
                                <div className="dropdown">
                                    <button className="btn btn-outline-primary dropdown-toggle" type="button" data-bs-toggle="dropdown">
                                        <i className="bi bi-person-circle me-1"></i> {name}
                                    </button>
                                    <ul className="dropdown-menu">
                                        <li><Link className="dropdown-item" to="/my-channel">
                                            <i className="bi bi-person me-2"></i> Мой канал
                                        </Link></li>
                                        <li><Link className="dropdown-item" to="/create-video">
                                            <i className="bi bi-upload me-2"></i> Загрузить видео
                                        </Link></li>
                                        <li>
                                            <hr className="dropdown-divider" />
                                        </li>
                                        <li><button className="dropdown-item text-danger" onClick={async () => await logout()}>
                                            <i className="bi bi-box-arrow-right me-2"></i> Выйти
                                        </button></li>
                                    </ul>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </nav>

        </>
    )
}