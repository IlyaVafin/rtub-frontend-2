import { useRef } from "react"
import { $fetch } from "../api/api"
import { useNavigate } from "react-router"

export default function CreateVideo() {
    const formRef = useRef()
    const navigate = useNavigate()
    async function submit(e) {
        e.preventDefault()
        const res = await $fetch('videos', "POST", new FormData(formRef.current))
        if (res.error) {
            for (const key in res?.errors) {
                const input = document.querySelector(`input[name="${key}"]`)
                input.insertAdjacentHTML("afterend", `<span class="text-danger">${res.errors[key]}</span>`)
            }
        } else {
            navigate('/my-channel')
        }
    }
    return (
        <>
            <div id="upload-page" className="page">
                <div className="container py-4">
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <div className="auth-form">
                                <h2 className="fw-bold text-center mb-4">Загрузить видео</h2>

                                <form ref={formRef} onSubmit={submit} id="upload-form">
                                    <div className="mb-3">
                                        <label className="form-label">Название видео</label>
                                        <input type="text" name="name" className="form-control" placeholder="Введите название видео" />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">Описание</label>
                                        <textarea name="description" className="form-control" rows="4" placeholder="Опишите содержание вашего видео"
                                        ></textarea>
                                    </div>

                                    <div className="row mb-3">
                                        <div>
                                            <label className="form-label">Превью (изображение)</label>
                                            <input name="preview" type="file" className="form-control" accept="image/*" />
                                        </div>
                                        <div>
                                            <label className="form-label">Видеофайл</label>
                                            <input name="video" type="file" className="form-control" accept="video/*" />
                                        </div>
                                    </div>

                                    <div className="d-grid">
                                        <button type="submit" className="btn btn-primary">
                                            <i className="bi bi-upload me-2"></i> Загрузить видео
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}