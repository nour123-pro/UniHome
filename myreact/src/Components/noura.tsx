export default function ts(){
    return(
        <div className="card-container">
        <div className="card">
            <div className="card-icon">
                <i className="fas fa-check-circle"></i>
            </div>
            <div className="card-info">
                <h3>12</h3>
                <p>Completed Tasks</p>
            </div>
        </div>
        <div className="card">
            <div className="card-icon">
                <i className="fas fa-clock"></i>
            </div>
            <div className="card-info">
                <h3>5</h3>
                <p>Pending Tasks</p>
            </div>
        </div>
        <div className="card">
            <div className="card-icon">
                <i className="fas fa-users"></i>
            </div>
            <div className="card-info">
                <h3>7</h3>
                <p>Active Projects</p>
            </div>
        </div>
    </div>
    )
}