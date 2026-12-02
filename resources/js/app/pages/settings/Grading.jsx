import { useState } from 'react';
import { FiSave } from 'react-icons/fi';

export const Grading = () => {
    const [grading, setGrading] = useState({
        passingMark: '50',
        maximumMark: '100',
        showPercentage: true,
        showGrade: true,
        showTeacherComments: true,
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setGrading((current) => ({
            ...current,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Connect to your grading settings API.
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="mb-4">
                <h5 className="fw-bold mb-1">Grading & Report Cards</h5>
                <p className="text-secondary mb-0">
                    Configure basic grading rules and report card display options.
                </p>
            </div>

            <div className="row g-4">
                <div className="col-12 col-md-6">
                    <label className="form-label fw-semibold">Passing mark (%)</label>
                    <input
                        type="number"
                        name="passingMark"
                        className="form-control"
                        min="0"
                        max={grading.maximumMark}
                        value={grading.passingMark}
                        onChange={handleChange}
                        required
                    />
                    <small className="text-secondary">
                        The minimum mark considered a pass.
                    </small>
                </div>

                <div className="col-12 col-md-6">
                    <label className="form-label fw-semibold">Maximum mark</label>
                    <input
                        type="number"
                        name="maximumMark"
                        className="form-control"
                        min="1"
                        value={grading.maximumMark}
                        onChange={handleChange}
                        required
                    />
                    <small className="text-secondary">
                        The highest mark available for an assessment.
                    </small>
                </div>
            </div>

            <div className="border rounded-3 mt-4">
                <div className="p-3 border-bottom">
                    <h6 className="fw-bold mb-1">Report card display</h6>
                    <small className="text-secondary">
                        Choose which grading details appear on report cards.
                    </small>
                </div>

                <div className="p-3 d-flex flex-column gap-3">
                    <div className="form-check form-switch">
                        <input
                            className="form-check-input"
                            type="checkbox"
                            role="switch"
                            id="showPercentage"
                            name="showPercentage"
                            checked={grading.showPercentage}
                            onChange={handleChange}
                        />
                        <label className="form-check-label" htmlFor="showPercentage">
                            Display percentage
                        </label>
                    </div>

                    <div className="form-check form-switch">
                        <input
                            className="form-check-input"
                            type="checkbox"
                            role="switch"
                            id="showGrade"
                            name="showGrade"
                            checked={grading.showGrade}
                            onChange={handleChange}
                        />
                        <label className="form-check-label" htmlFor="showGrade">
                            Display grade
                        </label>
                    </div>

                    <div className="form-check form-switch">
                        <input
                            className="form-check-input"
                            type="checkbox"
                            role="switch"
                            id="showTeacherComments"
                            name="showTeacherComments"
                            checked={grading.showTeacherComments}
                            onChange={handleChange}
                        />
                        <label className="form-check-label" htmlFor="showTeacherComments">
                            Display teacher comments
                        </label>
                    </div>
                </div>
            </div>

            <div className="d-flex justify-content-end border-top mt-4 pt-3">
                <button type="submit" className="btn btn-primary px-4">
                    <FiSave className="me-2" />
                    Save changes
                </button>
            </div>
        </form>
    );
};
