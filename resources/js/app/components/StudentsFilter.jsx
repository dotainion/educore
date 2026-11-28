
import React, { useEffect, useRef, useState } from 'react';
import { Dropdown } from '../widgets/Dropdown';
import { AcademicYear } from './AcademicYear';
import { api } from '../service/Api';

export const StudentsFilter = ({ onChange, className }) => {
    const [forms, setForms] = useState([]);
    const [searchType, setSearchType] = useState('name');
    const [name, setName] = useState('');
    const [academicYear, setAcademicYear] = useState('');
    const [classId, setClassId] = useState('');
    const [studentLoading, setStudentLoading] = useState(false);

    const timeoutRef = useRef();
    const payloadRef = useRef({
        firstName: name,
        lastName: name,
        classId,
        academicYear,
    });

    const payload = (args=null) =>{
        if(args === null){
            return {
                ...payloadRef.current,
                firstName: payloadRef.current.firstName,
                lastName: payloadRef.current.lastName,
            }
        }
        let tempPayload = payloadRef.current;

        args.forEach((arg)=>{
            const key = Object.keys(arg).find((a)=>a !== 'fx');
            const fx = Object.keys(arg).find((a)=>a === 'fx');

            tempPayload[key] = arg[key];
            if(fx) arg[fx](arg[key]);
        });

        return payloadRef.current = tempPayload;
    }

    const typeChange = (type) => {
        setSearchType(type);
        payload([
            {firstName: '' },
            {lastName: '', fx: setName},
            {classId: '', fx: setClassId},
            {academicYear: '', fx: setAcademicYear},
        ]);
    };

    const yearChange = (value) => {
        fetchClass({academicYear: value});
        payload([
            {classId: '', fx: setClassId},
            {academicYear: value, fx: setAcademicYear}
        ]);

        if(!classId) return;

        clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
            fetchStudents();
        }, 500);
    };

    const formChange = (value) => {
        fetchStudents();
        payload([{classId: value, fx: setClassId}]);
    };

    const search = (value) => {
        payload([
            {firstName: value},
            {lastName: value, fx: setName}
        ]);
        clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
            fetchStudents();
        }, 500);
    };

    const fetchClass = (data=null) =>{
        api.get('/class/list', {params: data}).then((response)=>{
            setForms(response.data.classForms);
        }).catch((error)=>{
            console.log(error);
        });
    }

    const fetchStudents = () =>{
        setStudentLoading(true);
        api.get('/student/search', {
            params: payload()
        }).then((response)=>{
            onChange?.(response.data.students);
        }).catch((error)=>{
            console.log(error);
        }).finally(()=>setStudentLoading(false));
    }

    useEffect(()=>{
        fetchClass();
    }, []);

    return (
        <div className={className}>
            <div className="d-flex align-items-center gap-3 mb-4">
                <div className="rounded-3 bg-primary bg-opacity-10 p-2">
                    <i className="bi bi-search text-primary fs-5"></i>
                </div>
                <div>
                    <h5 className="fw-semibold mb-1">Find Student Records</h5>
                    <p className="text-secondary small mb-0">Select a search method to find student records.</p>
                </div>
            </div>

            <div className="mb-3">
                <label className="form-label fw-semibold small mb-1">Search by</label>
                <div className="d-flex flex-wrap gap-2">
                    {[
                        { value: 'name', label: 'Student Name', icon: 'bi-person' },
                        { value: 'form', label: 'Form', icon: 'bi-people' },
                        { value: 'academicYear', label: 'Academic Year', icon: 'bi-calendar3' },
                    ].map(option => (
                        <button
                            key={option.value}
                            type="button"
                            onClick={() => typeChange(option.value)}
                            className={`btn btn-sm rounded-3 px-2 d-flex align-items-center gap-1 ${
                                searchType === option.value
                                    ? 'btn-primary'
                                    : 'btn-outline-secondary'
                            }`}
                        >
                            <i className={`bi ${option.icon}`}></i>
                            {option.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Dynamic search fields */}
            <div className="row g-3 align-items-end">
                {searchType === 'name' && (
                    <div className="col-12">
                        <label className="form-label fw-medium small mb-1">Student Name</label>
                        <div className="input-group">
                            <span className="input-group-text bg-body-tertiary">
                                <i className="bi bi-person text-secondary"></i>
                            </span>
                            <input
                                type="search"
                                className="form-control"
                                placeholder="Enter student name..."
                                value={name}
                                onChange={e => search(e.target.value)}
                            />
                        </div>
                    </div>
                )}

                {['form', 'academicYear'].includes(searchType) && (
                    <div className="col-12 col-sm-6 col-md-4">
                        <label className="form-label fw-medium small mb-1">Select Form</label>
                        <div className="input-group flex-nowrap">
                            <span className="input-group-text bg-body">
                                <i className="bi bi-people"></i>
                            </span>
                            <Dropdown
                                parentClassName="w-100"
                                className="form-control rounded-start-0 w-100"
                                placeholder="Choose a class"
                                as="select"
                                value={classId}
                                loading={studentLoading}
                                onChange={e => formChange(e.value)}
                                options={forms.map((a)=>({label: a.attributes.name, value: a.id}))}
                            />
                        </div>
                    </div>
                )}

                {searchType === 'academicYear' && (
                    <div className="col-12 col-sm-6 col-md-4">
                        <label className="form-label fw-medium small mb-1">Academic Year</label>
                        <AcademicYear
                            parentClassName="w-100"
                            value={academicYear}
                            onChange={(option) => yearChange(option.value)}
                        />
                    </div>
                )}
            </div>
        </div>
    );
};
