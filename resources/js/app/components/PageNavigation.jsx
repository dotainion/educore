import { useMemo, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export const PageNavigation = ({ routesObjects, firstPath }) => {
    
    const navigate = useNavigate();
    const location = useLocation();

    const timeoutRef = useRef();

    const steps = Object.entries(routesObjects)
        .filter(([key, value]) => !['base', 'absolute'].includes(key) && typeof value === 'string')
        .map(([key, value]) => value);

    const currentStep = useMemo(()=>{
        const base = routesObjects.base.replace('*', '');
        const found = steps.find((p)=>p.startsWith(base));
        if(found) return location.pathname;
        return location.pathname.replace(base, '');
    }, [routesObjects, location, steps]);

    const currentIndex = steps.indexOf(currentStep);

    const continues = (response) => {
        if (currentIndex !== -1 && currentIndex < steps.length - 1) {
            navigate(steps[currentIndex + 1]);
        }
    };

    const previous = () => {
        if (currentIndex > 0) {
            navigate(steps[currentIndex - 1]);
        }
    };

    const onClick = () => {
        if(window?.hasNavError?.()) return;

        const form = document.querySelector('form');
        if(!form) return continues();

        form.requestSubmit();
        
        clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
            if(!form?.apiRequest) return;
            form.apiRequest.then(continues).catch((error)=>{
                console.log(error);
            });
        }, 500);
    }

    return (
        <div className="d-flex justify-content-center gap-2">
            {!location.pathname.endsWith(firstPath) && (
                <button
                    type="button"
                    className="d-flex align-items-center gap-2 btn btn-secondary px-4"
                    onClick={previous}
                >
                    <i className="bi bi-arrow-left"></i>
                    Previouse
                </button>
            )}
            <button
                type="button"
                data-continue="continue"
                className="d-flex align-items-center gap-2 btn btn-primary px-4"
                onClick={onClick}
            >
                Continue
                <i className="bi bi-arrow-right"></i>
            </button>
        </div>
    );
};
