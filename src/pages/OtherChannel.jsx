import { useEffect, useRef, useState } from "react"
import { Form, Link, useParams } from "react-router"
import { $fetch } from "../api/api"

export default function OtherChannel() {
    const { nickname } = useParams()
    const [channel, setChannel] = useState()
    const [page, setPage] = useState()
    const [lastPage, setLastPage] = useState()
    const [payUrl, setPayUrl] = useState("")
    const formRef = useRef()
    useEffect(() => {
        async function getChannel(params) {
            const res = await $fetch(`channels/${nickname}`, "GET")
            if (!res?.error) {
                setChannel(res.data)
                setLastPage(res.data.last_page)
                setPage(res.data.current_page)
            }
        }
        getChannel()
    }, [page])

    function nextPage() {
        if (page >= lastPage) return
        setPage(prev => prev + 1)
    }
    function prevPage() {
        if (page == 1) return;
        setPage(prev => prev - 1)
    }
    async function donate(e) {
        e.preventDefault()
        const res = await $fetch(`channels/${nickname}`, "POST", new FormData(formRef.current))
        if (res.error) {
            for (const key in res?.errors) {
                const input = document.querySelector(`input[name="${key}"]`)
                input.insertAdjacentHTML("afterend", `<span class="text-danger">${res.errors[key]}</span>`)
            }
        } else {
            setPayUrl(res.data.pay_url)
        }
    }
    return (
        <>
            <div id="channel-page" className="page">
                <div className="container py-4">
                    {channel && (
                        <>
                            <div className="channel-header">
                                <div className="row align-items-center">
                                    <div className="col-md-3 text-center text-md-start">
                                        <img src={`${channel.profile.avatar}`} className="channel-avatar mb-3 mb-md-0"
                                            alt="Аватар канала" />
                                    </div>
                                    <div className="col-md-9">
                                        <h2 className="fw-bold mb-2">{channel.profile.nickname}</h2>
                                        <p className="text-muted mb-3">Канал о веб-разработке, фронтенд технологиях и создании современных
                                            приложений.</p>

                                        <div className="channel-stats">
                                            <div className="stat-item">
                                                <div className="stat-value">{channel.profile.count_videos}</div>
                                                <div className="stat-label">Видео</div>
                                            </div>
                                            <div className="stat-item">
                                                <div className="stat-value">{channel.profile.count_views}</div>
                                                <div className="stat-label">Просмотров</div>
                                            </div>
                                        </div>

                                        <button className="btn btn-primary mt-3" data-bs-toggle="modal" data-bs-target="#donateModal">
                                            <i className="bi bi-heart me-1"></i> Задонатить
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <h4 className="fw-bold mb-3">Видео канала</h4>

                            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
                                {channel.videos.map(v => (
                                    <div key={v.id} className="col">
                                        <div className="video-card">
                                            <Link to={`/video/${v.id}`}>
                                                <img src={`${v.preview}`} className="video-thumbnail"
                                                    alt="Превью видео" />
                                            </Link>
                                            <div className="video-info">
                                                <h6 className="video-title">{v.name}</h6>
                                                <div className="video-meta">
                                                    <span>{v.views} просмотров • {v.created_at}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <nav aria-label="Навигация по страницам" className="d-flex justify-content-center">
                                <ul className="pagination">
                                    <li className="page-item">
                                        <button onClick={prevPage} className="page-link" href="#" aria-label="Предыдущая">
                                            <i className="bi bi-chevron-left"></i>
                                        </button>
                                    </li>
                                    {Array.from({ length: lastPage }).map((item, i) => (
                                        <li key={i} className={`page-item ${i + 1 == page ? 'active' : ''}`}><button className="page-link" onClick={() => setPage(i + 1)}>{i + 1}</button></li>
                                    ))}
                                    <li className="page-item">
                                        <button onClick={nextPage} className="page-link" href="#" aria-label="Следующая">
                                            <i className="bi bi-chevron-right"></i>
                                        </button>
                                    </li>
                                </ul>
                            </nav>
                        </>
                    )}
                </div>
            </div>

            <div className="modal fade" id="donateModal" tabIndex="-1">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title fw-bold">Поддержать канал</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div className="modal-body">
                            <p className="mb-3">Введите сумму для канала <strong>{channel?.profile.nickname}</strong></p>

                            <form onSubmit={donate} ref={formRef} id="donate-form">
                                <div className="mb-3">
                                    <label className="form-label">Сумма (RUB)</label>
                                    <input type="number" name="sum" className="form-control" min="1" max="1000" step="0.01" placeholder="10.00"
                                        required />
                                </div>

                                {payUrl && (
                                    <div id="payment-link" className="alert alert-light">
                                        <h6 className="fw-bold">Ссылка для оплаты:</h6>
                                        <a href="#" className="text-break">{payUrl}</a>
                                    </div>
                                )}

                                <div className="d-grid">
                                    <button type="submit" className="btn btn-primary">Отправить</button>
                                </div>

                                <div style={{ display: "none !important" }}>
                                    Ссылка на оплату: <a href="" target="_blank">link</a>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}