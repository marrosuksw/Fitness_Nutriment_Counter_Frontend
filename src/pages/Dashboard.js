import { Link, Outlet } from "react-router-dom";
import DashboardSummary from "../components/DashboardStats";

const Dashboard = () => {
    return(
        <div>
            <DashboardSummary />
        </div>
    );
};

export default Dashboard;