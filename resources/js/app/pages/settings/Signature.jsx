import { useEffect, useState } from 'react';
import { SignatureInput } from '../../widgets/SignatureInput';
import { api } from '../../service/Api';
import { useAuth } from '../../providers/AuthProvider';

const signatureTypes = {
    teacher1Signature: 'Teacher 1 Signature',
    teacher2Signature: 'Teacher 2 Signature',
    principalSignature: 'Principal Signature',
    deanSignature: 'Dean Signature'
};

export const Signature = () => {
    const { user } = useAuth();
    
    const [signatureType, setSignatureType] = useState(null);
    const [signature, setSignature] = useState(null);
    const [savedSignature, setSavedSignature] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState(null);

    const handleSave = async () => {
        if (!signature) return;

        setSaving(true);
        setMessage(null);

        try {
            const formData = new FormData();
            formData.append('signatureType', signatureType);
            formData.append('signature', signature);

            const response = await api.post('/document/create', formData);

            setSavedSignature(response.data.document);
            setSignature(null);

            setMessage({
                type: 'success',
                text: 'Your signature has been saved successfully.'
            });
        } catch {
            setMessage({
                type: 'danger',
                text: 'Unable to save your signature. Please try again.'
            });
        } finally {
            setSaving(false);
        }
    };

    useEffect(() => {
        // Replace this with your authenticated user's permission data.
        const permission = 'teacher1Signature';

        setSignatureType(signatureTypes[permission] ? permission : null);

        api.get('/document/find', {
            params: { referenceId: user.id }
        }).then((response) => {
            setSavedSignature(response.data.document || null);
        }).catch(() => {
            setMessage({
                type: 'danger',
                text: 'Unable to load your signature.'
            });
        }).finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div className="d-flex justify-content-center py-5">
                <div className="spinner-border spinner-border-sm text-primary" />
            </div>
        );
    }

    if (!signatureType) {
        return (
            <div className="alert alert-warning">
                You do not have permission to manage a signature.
            </div>
        );
    }

    return (
        <div className="container-fluid px-0">

            {/* Page heading */}
            <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
                <div>
                    <div className="d-flex align-items-center gap-2 mb-1">
                        <i className="bi bi-gear text-secondary" />
                        <span className="text-secondary small">Settings</span>
                    </div>

                    <h4 className="fw-semibold mb-1">
                        Signature Settings
                    </h4>

                    <p className="text-secondary small mb-0">
                        Manage your official signature used on student progress reports.
                    </p>
                </div>

                <span className="badge text-bg-light border fw-normal px-3 py-2">
                    <i className="bi bi-shield-check me-1" />
                    Account signature
                </span>
            </div>

            {/* Feedback */}
            {message && (
                <div className={`alert alert-${message.type} alert-dismissible fade show`} role="alert">
                    {message.text}
                    <button
                        type="button"
                        className="btn-close"
                        onClick={() => setMessage(null)}
                    />
                </div>
            )}

            <div className="row g-4">

                {/* Main content */}
                <div className="col-12 col-xl-8">
                    <div className="card border shadow-sm">
                        <div className="card-body p-3 p-md-4">

                            <div className="d-flex align-items-center gap-3 mb-4">
                                <div className="rounded-3 bg-light p-3">
                                    <i className="bi bi-pen fs-4 text-secondary" />
                                </div>

                                <div>
                                    <h5 className="fw-semibold mb-1">
                                        {signatureTypes[signatureType]}
                                    </h5>
                                    <p className="text-secondary small mb-0">
                                        Your assigned signature type
                                    </p>
                                </div>
                            </div>

                            <hr className="text-secondary opacity-25" />

                            {/* Signature editor */}
                            <div className="mb-3">
                                <h6 className="fw-semibold mb-1">
                                    {savedSignature ? 'Replace signature' : 'Create your signature'}
                                </h6>
                                <p className="text-secondary small mb-3">
                                    Draw your signature or upload an existing signature image.
                                </p>
                                <SignatureInput
                                    value={savedSignature}
                                    onChange={setSignature}
                                />
                            </div>

                            <div className="d-flex flex-wrap justify-content-end gap-2 mt-4">
                                <button
                                    type="button"
                                    className="btn btn-primary px-4"
                                    onClick={handleSave}
                                    disabled={!signature || saving}
                                >
                                    {saving ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2" />
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            <i className="bi bi-check2 me-1" />
                                            Save Changes
                                        </>
                                    )}
                                </button>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Information panel */}
                <div className="col-12 col-xl-4">
                    <div className="card border shadow-sm mb-3">
                        <div className="card-body p-3">
                            <div className="d-flex align-items-center gap-2 mb-3">
                                <i className="bi bi-info-circle text-primary fs-5" />
                                <h6 className="fw-semibold mb-0">
                                    About your signature
                                </h6>
                            </div>

                            <p className="text-secondary small">
                                Your signature is associated with your account
                                and automatically used in the applicable sections
                                of student progress reports.
                            </p>

                            <hr className="text-secondary opacity-25" />

                            <div className="d-flex gap-2 mb-3">
                                <i className="bi bi-shield-lock text-secondary" />
                                <div>
                                    <div className="small fw-medium">Secure storage</div>
                                    <small className="text-secondary">
                                        Your signature is stored securely and linked to your account.
                                    </small>
                                </div>
                            </div>

                            <div className="d-flex gap-2 mb-3">
                                <i className="bi bi-file-earmark-check text-secondary" />
                                <div>
                                    <div className="small fw-medium">Progress reports</div>
                                    <small className="text-secondary">
                                        Your saved signature is available when preparing applicable reports.
                                    </small>
                                </div>
                            </div>

                            <div className="d-flex gap-2">
                                <i className="bi bi-clock-history text-secondary" />
                                <div>
                                    <div className="small fw-medium">Historical records</div>
                                    <small className="text-secondary">
                                        Finalized reports should retain the signature used when they were approved.
                                    </small>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="alert alert-light border small mb-0">
                        <i className="bi bi-lightbulb me-2 text-warning" />
                        Ensure your signature is clear and matches your official signature.
                    </div>
                </div>

            </div>
        </div>
    );
};
