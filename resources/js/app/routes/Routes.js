const nestedRoutes = (pathname) => ({
    absolute: () => {
        if(!routes[pathname]){
            return console.error(`"${pathname}" not found in routes.`);
        }
        //declaring absolute there removes it from the object
        const { absolute, ...nested } = routes[pathname];
        const prefix = nested.base.replace('*', '');

        return Object.fromEntries(
            Object.entries(nested).map(([key, value]) => [
                    key,
                    typeof value === 'function'
                        ? (...args) => prefix + value(...args)
                        : prefix + value
                ])
        );
    }
});

export const routes = {
    default: '/',
    signIn: '/login',
    signOut: '/logout',
    recovery: '/recovery',
    signUp: '/register',
    gradeEntry: '/grade/entry',
    progressReport: {
        base: '/progress/report/*',
        workspace: 'workspace',
        studentDetails: 'student/details',
        chooseTerm: 'choose/term',
        startReport: 'start/a/report',
        attendanceBehaviour: (reportId=':reportId') => `attendance/behaviour/${reportId}`,
        academicResults: (reportId=':reportId') => `academic/results/${reportId}`,
        performanceComments: (reportId=':reportId') => `performance/comments/${reportId}`,
        approvalReview: (reportId=':reportId') => `approval/review/${reportId}`,
        finalReview: (reportId=':reportId') => `final/review/${reportId}`,
        ...nestedRoutes('progressReport')
    },
    viewProgressReport: '/view/progress/report',
    reportCard: '/report/card',
    reportCardList: '/report/card/list',
    progressReportList: '/progress/report/list',
    academicReports: '/academic/reports',
    teachers: '/teachers',
    viewTeacher: (teacherId=':teacherId') => `/teacher/view/${teacherId}`,
    editTeacher: {
        information: (teacherId=':teacherId') => `/edit/teacher/information/${teacherId}`,
        assignClasses: (teacherId=':teacherId') => `/edit/teacher/ssign/classes/${teacherId}`,
        assignSubjects: (teacherId=':teacherId') => `/edit/teacher/assign/subjects/${teacherId}`,
        employment: (teacherId=':teacherId') => `/edit/teacher/employment/${teacherId}`,
        documents: (teacherId=':teacherId') => `/edit/teacher/documents/${teacherId}`,
        additionalInformation: (teacherId=':teacherId') => `/edit/teacher/additional/information/${teacherId}`,
    },
    teacherCrud: {
        base: '/teacher/*',
        information: (teacherId=':teacherId') => `information/${teacherId}`,
        assignClasses: (teacherId=':teacherId') => `ssign/classes/${teacherId}`,
        assignSubjects: (teacherId=':teacherId') => `assign/subjects/${teacherId}`,
        employment: (teacherId=':teacherId') => `employment/${teacherId}`,
        documents: (teacherId=':teacherId') => `documents/${teacherId}`,
        additionalInformation: (teacherId=':teacherId') => `additional/information/${teacherId}`,
        ...nestedRoutes('teacherCrud')
    },
    students: '/students',
    viewStudent: (studentId=':studentId') => `/student/view/${studentId}`,
    editStudent: {
        information: (studentId=':studentId') => `/edit/student/information/${studentId}`,
        address: (studentId=':studentId') => `/edit/student/address/${studentId}`,
        guardian: (studentId=':studentId') => `/edit/student/parent/guardian/${studentId}`,
        contacts: (studentId=':studentId') => `/edit/student/emergency/contacts/${studentId}`,
        medical: (studentId=':studentId') => `/edit/student/medical/information/${studentId}`,
        documents: (studentId=':studentId') => `/edit/student/documents/${studentId}`,
    },
    studentCrud: {
        base: '/student/*',
        information: (studentId=':studentId') => `information/${studentId}`,
        address: (studentId=':studentId') => `address/${studentId}`,
        guardian: (studentId=':studentId') => `parent/guardian/${studentId}`,
        contacts: (studentId=':studentId') => `emergency/contacts/${studentId}`,
        medical: (studentId=':studentId') => `medical/information/${studentId}`,
        documents: (studentId=':studentId') => `documents/${studentId}`,
        review: (studentId=':studentId') => `documents/&/review/${studentId}`,
        ...nestedRoutes('studentCrud')
    },
    classes: '/classes',
    addClass: '/class/create',
    timetable: '/timetable',
    subjects: '/subjects',
    addSubject: '/subject/create',
    takeAttendance: '/take/attendance',
    attendanceHistory: '/attendance/history',
    academicAttendance: '/academic/attendance',
    reportsAnalytics: '/reports/&/analytics',
    dashboard: '/dashboard',
    notifications: '/notifications',
    settings: {
        base: '/settings/*',
        navigation: 'navigation',
        account: 'account',
        profile: 'profile',
        grading: 'grading',
        signature: 'signature',
        security: 'security',
        notification: 'notifications',
        appearance: 'appearance',
        preference: 'preference',
        ...nestedRoutes('settings')
    },
    accessControl: {
        base: '/access/control/*',
        users: 'users',
        roles: (userId=':userId') => `user/roles/${userId}`,
        assign: (userId=':userId', roleId=':roleId') => `assign/role/${userId}/${roleId}`,
        ...nestedRoutes('accessControl')
    }
}
