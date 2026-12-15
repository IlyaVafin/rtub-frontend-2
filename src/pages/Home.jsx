import { useEffect, useState } from "react"
import { $fetch } from "../api/api"
import { Link } from "react-router"

export default function Home() {
    const [videos, setVideos] = useState(null)
    const [filters, setFilters] = useState(localStorage.getItem('filters') || {
        query: "",
        max_views: "",
        min_views: "",
        sort: "desc"
    })
    const [page, setPage] = useState()
    const [lastPage, setLastPage] = useState()
    useEffect(() => {
        async function getVideos() {
            const res = await $fetch("videos", "GET", { ...filters, page })
            if (!res?.error) {
                setVideos(res.data.videos)
                setPage(res.data.current_page)
                setLastPage(res.data.last_page)
            }
        }
        getVideos()
    }, [page])

    function nextPage() {
        if (page >= lastPage) return
        setPage(prev => prev + 1)
    }
    function prevPage() {
        if (page == 1) return;
        setPage(prev => prev - 1)
    }

    function changeField(e) {
        const { name, value } = e.target
        setFilters({ ...filters, [name]: value })
    }

    function submitFilter(e) {
        e.preventDefault()
        setPage(0)
    }
    return (
        <>
            <div id="explore-page" className="page">
                <div className="container py-4">
                    <div className="card border-0 shadow-sm mb-4">
                        <div className="card-body p-4 d-flex flex-column gap-4">
                            <div className="d-flex flex-column gap-2">
                                <label className="form-label fw-medium">Поиск</label>
                                <input type="text" name="query" value={filters.query} onChange={changeField} className="form-control search-input mw-40" placeholder="Minecraft гайд" />
                            </div>

                            <div className="d-flex flex-column gap-2">
                                <label className="form-label fw-medium">Фильтр по просмотрам</label>
                                <div className="d-flex gap-3">
                                    <div className="flex-grow-1">
                                        <input type="number" className="form-control" placeholder="От" min="0" name="min_views" value={filters.min_views} onChange={changeField} id="min-views" />
                                    </div>
                                    <div className="flex-grow-1">
                                        <input name="max_views" value={filters.max_views} onChange={changeField} type="number" className="form-control" placeholder="До" min="0" id="max-views" />
                                    </div>
                                </div>
                            </div>

                            <div className="d-flex flex-column gap-2">
                                <span className="fw-medium">Сортировка:</span>
                                <select name="sort" value={filters.sort} onChange={changeField} className="form-select">
                                    <option value="asc">По кол-ву просмотров (по возрастанию)</option>
                                    <option value="desc">По кол-ву просмотров (по убыванию)</option>
                                </select>
                            </div>

                            <button onClick={submitFilter} className="mx-auto btn btn-primary" type="button">
                                <i className="bi bi-funnel me-2"></i>Применить
                            </button>
                        </div>
                    </div>
                    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4 mb-5">
                        {videos && videos.map(v => (
                            <div key={v.id} className="col">
                                <div className="video-card h-100">
                                    <div className="position-relative">
                                        <Link to={`/video/${v.id}`}>
                                            <img src={v.preview} className="video-thumbnail"
                                                alt="Превью видео" />
                                        </Link>
                                    </div>
                                    <div className="video-info">
                                        <div className="d-flex">
                                            <div className="flex-grow-1">
                                                <h6 className="video-title mb-1">{v.name}</h6>
                                                <Link to={`other-channel/${v.author}`} className="video-author">{v.author}</Link>
                                                <div className="video-meta">
                                                    <span>{v.views} просмотров • {v.created_at}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>


                    <nav aria-label="Навигация по страницам" className="d-flex justify-content-center">
                        <ul className="pagination">
                            <li className="page-item">
                                <button className="page-link" onClick={prevPage} aria-label="Предыдущая">
                                    <i className="bi bi-chevron-left"></i>
                                </button>
                            </li>
                            {Array.from({ length: lastPage }).map((item, i) => (
                                <li key={i} className={`page-item ${i + 1 == page ? 'active' : ''}`}><button className="page-link" onClick={() => setPage(i + 1)}>{i + 1}</button></li>
                            ))}

                            <li className="page-item">
                                <button className="page-link" onClick={nextPage} aria-label="Следующая">
                                    <i className="bi bi-chevron-right"></i>
                                </button>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </>
    )
}