import { useState } from "react"

export const RecentActivity = () =>{
    const [activities, setActivities] = useState([
        {
            id: 1,
            title: 'F1A reports published',
            description: '22 student reports',
            date: 'Nov 18, 2026',
            icon: 'bi-check-circle',
            color: 'text-success'
        },
        {
            id: 2,
            title: 'F1J reports updated',
            description: '16 of 24 completed',
            date: 'Today',
            icon: 'bi-pencil-square',
            color: 'text-primary'
        },
        {
            id: 3,
            title: 'F3B submitted for review',
            description: '25 student reports',
            date: 'Nov 20, 2026',
            icon: 'bi-hourglass-split',
            color: 'text-warning'
        }
    ]);
    
    return(
        <div className="card border-0 shadow-sm">
            <div className="card-body p-3 p-md-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h6 className="fw-bold mb-0">Recent Activity</h6>
                    <span className="small text-primary">
                        {activities.length} activities
                    </span>
                </div>

                <div className="d-flex flex-column gap-3">
                    {activities.slice(0, 5).map(activity => (
                        <div className="d-flex gap-3"
                            key={activity.id}>

                            <span className={activity.color}>
                                <i className={`bi ${activity.icon} fs-5`}></i>
                            </span>

                            <div>
                                <div className="small fw-semibold">
                                    {activity.title}
                                </div>

                                <div className="small text-secondary">
                                    {activity.description}
                                </div>

                                <div className="small text-secondary mt-1">
                                    {activity.date}
                                </div>
                            </div>

                        </div>
                    ))}

                </div>

            </div>

        </div>
    )
}