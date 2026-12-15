import { useEffect, useState } from "react"
import { $fetch } from "../api/api"
import { Link } from "react-router"

export default function MyChannel() {
    const [channel, setChannel] = useState()
    useEffect(() => {
        async function getUser() {
            const res = await $fetch('me', "GET")
            if (!res.error) {
                setChannel(res.data)
            }
        }
        getUser()
    }, [])

    async function deleteVideo(id) {
        const res = await $fetch(`videos/${id}`, "DELETE")
        if (!res.error) {
            setChannel({ ...channel, profile: { ...channel?.profile, count_videos: channel.profile.count_videos - 1 }, videos: channel.videos.filter(v => v.id != id) })
        }
    }
    return (
        <>
            <div id="my-channel-page" className="page">
                <div className="container py-4">
                    <div className="channel-header">
                        <div className="row align-items-center">
                            <div className="col-md-3 text-center text-md-start">
                                <img src="#" className="channel-avatar mb-3 mb-md-0"
                                    alt="Мой аватар" />
                            </div>
                            <div className="col-md-9">
                                <h2 className="fw-bold mb-2">{channel?.profile.nickname}</h2>
                                <p className="text-muted mb-3">Ваш канал</p>

                                <div className="channel-stats">
                                    <div className="stat-item">
                                        <div className="stat-value">{channel?.profile.count_videos}</div>
                                        <div className="stat-label">Видео</div>
                                    </div>
                                    <div className="stat-item">
                                        <div className="stat-value">{channel?.profile.count_views}</div>
                                        <div className="stat-label">Просмотров</div>
                                    </div>
                                    <div className="stat-item">
                                        <div className="stat-value">₽{channel?.profile.balance}</div>
                                        <div className="stat-label">Баланс</div>
                                    </div>
                                </div>

                                <div className="mt-3">
                                    <Link to="/create-video" className="btn btn-primary me-2">
                                        <i className="bi bi-upload me-1"></i> Загрузить видео
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-lg-8">
                            <h4 className="fw-bold mb-3">Мои видео</h4>

                            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                                {channel?.videos.map(v => (
                                    <div className="col">
                                        <div className="video-card">
                                            <Link to={`/video/${v.id}`}>
                                                <img src={`${v.preview}`} className="video-thumbnail"
                                                    alt="Превью видео" />
                                            </Link>
                                            <div className="video-info">
                                                <h6 className="video-title">{v.name}</h6>
                                                <div className="video-meta mb-3">
                                                    <span>{v.views} просмотров • {v.created_at}</span>
                                                    <span> Статус • {v.status == "approved" ? "подтверждено" : "на модерации"}</span>
                                                </div>
                                                <div className="d-flex justify-content-between">
                                                    <Link to={`/update-video/${v.id}`} className="btn btn-outline-primary btn-sm"
                                                    >
                                                        <i className="bi bi-pencil"></i>
                                                    </Link>
                                                    <button onClick={() => deleteVideo(v.id)} className="btn btn-outline-danger btn-sm">
                                                        <i className="bi bi-trash"></i>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="col-lg-4">
                            <h4 className="fw-bold mb-3">Топ донатеров</h4>
                            {channel?.donations.sort((a, b) => b - a).slice(0, 2).map((d, i) => (
                                <div className="donator-card d-flex justify-content-between align-items-center">
                                    <div className="text-muted">{i + 1} место - {d.donater}</div>
                                    <div className="donator-amount">₽{d.sum}</div>
                                </div>

                            ))}

                            <h4 className="fw-bold mb-3">Все донаты</h4>
                            {channel?.donations.map((d, i) => (
                                <div className="donator-card d-flex justify-content-between align-items-center">
                                    <div className="text-muted">{i + 1} место - {d.donater}</div>
                                    <div className="donator-amount">₽{d.sum}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}