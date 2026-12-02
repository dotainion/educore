export const BaseSidebar = ({ header, show, onClose, onItemClick, onIsActive, menus }) =>{
    if(!show) return null;
    return(
        <>
            <div
                className="position-fixed top-0 start-0 p-3 bg-white vh-100 overflow-auto"
                style={{
                    zIndex: 1047,
                    width: "260px",
                    minWidth: "260px",
                }}
            >
                <li className="d-flex align-items-center gap-3 list-group-item text-truncate">
                    <i className="bi bi-gear"></i>
                    <h4 className="mb-0 fs-5 text-muted">{header}</h4>
                </li>
                <hr></hr>
                <ul className="list-group">
                    {menus.map((menu)=>(
                        <li
                            onClick={()=>onItemClick(menu)}
                            className={`list-group-item list-group-item-action text-truncate ${
                                onIsActive?.(menu) ? 'active' : ''
                            }`}
                            key={`base-layout-item-${menu.label}`}
                        >
                            {menu.label}
                        </li>
                    ))}
                </ul>
            </div>
            <div
                onClick={onClose}
                className="position-absolute top-0 start-0 bg-dark bg-opacity-10 vh-100 w-100"
                style={{zIndex: 1046}}
            ></div>
        </>
    )
}
