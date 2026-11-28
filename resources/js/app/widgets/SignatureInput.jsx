
import { useEffect, useRef, useState } from 'react';
import SignatureCanvas from 'react-signature-canvas';

export const SignatureInput = ({ value = null, onChange = () => {} }) => {
    const signatureRef = useRef(null);
    const fileRef = useRef(null);

    const [mode, setMode] = useState('draw');
    const [signature, setSignature] = useState(value);
    const [dragging, setDragging] = useState(false);
    const [error, setError] = useState('');

    // Synchronize signature received from the parent/database
    useEffect(() => {
        setSignature(value);

        if (value) {
            setMode('upload');
        }
    }, [value]);

    const clearSignature = () => {
        signatureRef.current?.clear();
        setSignature(null);
        setError('');

        if (fileRef.current) {
            fileRef.current.value = '';
        }

        onChange(null);
    };

    const switchMode = (value) => {
        if (mode === value) return;

        setMode(value);
        setError('');

        if (fileRef.current) {
            fileRef.current.value = '';
        }
    };

    const processFile = (file) => {
        if (!file) return;

        if (!['image/png', 'image/jpeg'].includes(file.type)) {
            setError('Please upload a PNG or JPG image.');
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setError('Image size must not exceed 2MB.');
            return;
        }

        setError('');

        const reader = new FileReader();

        reader.onload = () => {
            setSignature(reader.result);
            onChange(file);
        };

        reader.readAsDataURL(file);
    };

    const uploadSignature = (e) => {
        processFile(e.target.files[0]);
        e.target.value = '';
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDragging(false);
        setMode('upload');

        processFile(e.dataTransfer.files[0]);
    };

    const handleDrawing = () => {
        if (signatureRef.current.isEmpty()) {
            onChange(null);
            return;
        }

        signatureRef.current.getTrimmedCanvas().toBlob((blob) => {
            if (!blob) return;

            const file = new File(
                [blob],
                'signature.png',
                { type: 'image/png' }
            );

            const preview = URL.createObjectURL(file);

            setSignature(preview);
            onChange(file);
        }, 'image/png');
    };

    return (
        <div>
            <div className="d-flex align-items-start gap-2">

                {/* Signature Area */}
                <div
                    className={`flex-grow-1 border rounded overflow-hidden bg-white ${
                        dragging ? 'border-primary bg-light' : ''
                    }`}
                    onDragOver={(e) => {
                        e.preventDefault();
                        setDragging(true);
                    }}
                    onDragLeave={(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget)) {
                            setDragging(false);
                        }
                    }}
                    onDrop={handleDrop}
                >
                    {mode === 'draw' ? (
                        <SignatureCanvas
                            ref={signatureRef}
                            penColor="black"
                            onEnd={handleDrawing}
                            canvasProps={{
                                width: 600,
                                height: 180,
                                className: 'w-100 d-block'
                            }}
                        />
                    ) : (
                        <div
                            role="button"
                            tabIndex={0}
                            className="d-flex align-items-center justify-content-center text-center p-3"
                            style={{ minHeight: 180, cursor: 'pointer' }}
                            onClick={() => fileRef.current.click()}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    fileRef.current.click();
                                }
                            }}
                        >
                            {signature ? (
                                <img
                                    src={signature}
                                    alt="Signature preview"
                                    className="img-fluid"
                                    style={{ maxHeight: 150 }}
                                />
                            ) : (
                                <div className="text-muted">
                                    <i className="bi bi-cloud-arrow-up fs-2"></i>
                                    <div className="fw-medium mt-2">
                                        Click or drop your signature here
                                    </div>
                                    <small>PNG or JPG · Maximum 2MB</small>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Vertical Toolbar */}
                <div className="d-flex flex-column gap-2">
                    <button
                        type="button"
                        className={`btn btn-sm ${mode === 'draw' ? 'btn-primary' : 'btn-outline-secondary'}`}
                        title="Draw signature"
                        onClick={() => switchMode('draw')}
                    >
                        <i className="bi bi-pen"></i>
                    </button>

                    <button
                        type="button"
                        className={`btn btn-sm ${mode === 'upload' ? 'btn-primary' : 'btn-outline-secondary'}`}
                        title="Upload signature"
                        onClick={() => switchMode('upload')}
                    >
                        <i className="bi bi-upload"></i>
                    </button>

                    <button
                        type="button"
                        className="btn btn-sm btn-outline-secondary"
                        title="Clear signature"
                        onClick={clearSignature}
                    >
                        <i className="bi bi-eraser"></i>
                    </button>

                    <input
                        ref={fileRef}
                        type="file"
                        accept="image/png,image/jpeg"
                        className="d-none"
                        onChange={uploadSignature}
                    />
                </div>
            </div>

            {error && (
                <div className="text-danger small mt-2">
                    <i className="bi bi-exclamation-circle me-1"></i>
                    {error}
                </div>
            )}

            <div className="text-muted small mt-2">
                {mode === 'draw'
                    ? 'Draw your signature using your mouse, finger or stylus.'
                    : 'Click or drag and drop a PNG or JPG signature.'}
            </div>
        </div>
    );
};
