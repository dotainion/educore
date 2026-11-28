import { Link } from "react-router-dom"

export const ButtonCardList = ({ options }) =>{
    return(
        <div className="row g-3 g-lg-4">
            {options.map((option) => (
                <div
                    className="col-12 col-sm-6 col-xl-4"
                    key={option.route}
                >
                    <Link
                        to={option.route}
                        className="card h-100 text-decoration-none text-reset shadow-sm"
                        aria-label={`${option.label}: ${option.title}`}
                    >
                        <div className="card-body p-3 p-sm-4 d-flex flex-column">
                            <div className="d-flex justify-content-center mb-4">
                                <div
                                    className={`rounded-circle bg-${option.color} bg-opacity-10 text-${option.color} d-flex align-items-center justify-content-center`}
                                    style={{
                                        width: "62px",
                                        height: "62px",
                                        flexShrink: 0,
                                    }}
                                >
                                    <i
                                        className={`bi ${option.icon} fs-3`}
                                        aria-hidden="true"
                                    ></i>
                                </div>
                            </div>

                            <h3 className="h6 text-center fw-bold mb-2">
                                {option.title}
                            </h3>

                            <p className="text-body-secondary small text-center mb-4">
                                {option.description}
                            </p>

                            <div className="mt-auto pt-3 border-top d-flex align-items-center justify-content-between">
                                <span
                                    className={`small fw-semibold text-${option.color}`}
                                >
                                    {option.label}
                                </span>

                                <i
                                    className={`bi bi-arrow-right text-${option.color}`}
                                    aria-hidden="true"
                                ></i>
                            </div>
                        </div>
                    </Link>
                </div>
            ))}
        </div>
    )
}