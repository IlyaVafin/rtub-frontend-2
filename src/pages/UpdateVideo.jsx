import { useEffect, useRef, useState } from "react"
import { useParams } from "react-router"
import { $fetch } from "../api/api"

export default function UpdateVideo() {
    const { uuid } = useParams()
    const [video, setVideo] = useState()
    const formRef = useRef()
    useEffect(() => {
        async function getVideo() {
            const res = await $fetch(`videos/${uuid}`, "GET")
            if (!res?.error) {
                setVideo(res.data.video)
            }
        }
        getVideo()
    }, [])

    async function updateVideo(e) {
        e.preventDefault()
        const res = await $fetch(`videos/${uuid}`, "PATCH", new FormData(formRef.current))
        if (res.error) {
            for (const key in res?.errors) {
                const input = document.querySelector(`input[name="${key}"]`)
                input.insertAdjacentHTML("afterend", `<span class="text-danger">${res.errors[key]}</span>`)
            }
        }
    }
    return (
        <>
            <div id="edit-video-page" className="page">
                <div className="container py-4">
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <div className="auth-form">
                                <h2 className="fw-bold text-center mb-4">Редактировать видео</h2>

                                {video && (
                                    <form ref={formRef} onSubmit={updateVideo} id="edit-video-form">
                                        <div className="mb-3">
                                            <label className="form-label">Название видео</label>
                                            <input type="text" name="name" className="form-control" defaultValue={`${video?.name}`} />
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label">Описание</label>
                                            <textarea name="description" defaultValue="Это мое первое видео, в котором я делюсь своими мыслями о веб-разработке." className="form-control" rows="4"></textarea>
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
                                                <i className="bi bi-check-circle me-2"></i> Сохранить
                                            </button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}