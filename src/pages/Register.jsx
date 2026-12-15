import { useRef } from "react"
import { $fetch } from "../api/api"
import { Link, useNavigate } from "react-router"

export default function Register() {
    const formRef = useRef()
    const navigate = useNavigate()
    async function submit(e) {
        e.preventDefault()
        const res = await $fetch('registration', "POST", new FormData(formRef.current))
        if (res.error) {
            for (const key in res.errors) {
                const input = document.querySelector(`input[name="${key}"]`)    
                input.insertAdjacentHTML('afterend', `<span class="text-danger">${res.errors[key]}</span>`)
            }
        } else {
            navigate('/login')
        }
    }
    return (
        <>
            <div id="register-page" className="page">
                <div className="auth-form">
                    <h2 className="fw-bold text-center mb-4">Регистрация</h2>

                    <form ref={formRef} onSubmit={submit} id="register-form">
                        <div className="mb-3">
                            <label className="form-label">Никнейм</label>
                            <input type="text" className="form-control" placeholder="Ваш уникальный никнейм" name="nickname" />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Электронная почта</label>
                            <input type="email" className="form-control" placeholder="example@mail.com" name="email" />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Пароль</label>
                            <input type="password" className="form-control" name="password" />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Дата рождения</label>
                            <input type="date" className="form-control" name="birthdate" />
                        </div>

                        <div className="mb-4">
                            <label className="form-label">Аватарка (опционально)</label>
                            <input type="file" className="form-control" accept="image/*" name="avatar" />
                        </div>

                        <div className="d-grid mb-3">
                            <button type="submit" className="btn btn-primary">Зарегистрироваться</button>
                        </div>

                        <div className="text-center">
                            <p className="mb-0">Уже есть аккаунт? <Link to="/login"
                                className="text-primary">Войти</Link></p>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}