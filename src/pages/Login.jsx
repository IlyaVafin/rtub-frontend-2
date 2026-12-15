import { useContext, useRef } from "react"
import { $fetch } from "../api/api"
import { userContext } from "../App"
import { Link, useNavigate } from "react-router"

export default function Login() {
    const formRef = useRef()
    const { user, setUser } = useContext(userContext)
    const navigate = useNavigate()
    async function submit(e) {
        e.preventDefault()
        const res = await $fetch('authorization', "POST", new FormData(formRef.current))
        if (res?.error) {
            for (const key in res?.errors) {
                const input = document.querySelector(`input[name="${key}"]`)
                input.setCustomValidity(res.errors[key])
                input.insertAdjacentHTML("afterend", `<span class="text-danger">${res.errors[key]}</span>`)
            }
        } else {
            setUser(true)
            localStorage.setItem('token', res.credentials.token)
            navigate('/')
        }
    }
    return (
        <>
            <div id="login-page" className="page">
                <div className="auth-form">
                    <h2 className="fw-bold text-center mb-4">Вход в аккаунт</h2>

                    <form method="POST" ref={formRef} onSubmit={submit} id="login-form">
                        <div className="mb-3">
                            <label className="form-label">Электронная почта</label>
                            <input type="email" name="email" className="form-control" placeholder="example@mail.com" />
                        </div>

                        <div className="mb-4">
                            <label className="form-label">Пароль</label>
                            <input type="password" name="password" className="form-control" />
                        </div>

                        <div className="d-grid mb-3">
                            <button type="submit" className="btn btn-primary">Войти</button>
                        </div>

                        <div className="text-center">
                            <p className="mb-0">Еще нет аккаунта? <Link to="/register" className="text-primary">Зарегистрироваться</Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}