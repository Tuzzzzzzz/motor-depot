import { useNavigate, useOutletContext } from "react-router-dom";
import DriverCard from "./driver-card/DriverCard";
import { Spin } from "antd";

export default function DriverInfo() {
    const driver = useOutletContext();
    const navigate = useNavigate();

    if (driver.isPending) return <Spin size="large" />;

    return (
        <DriverCard
            driver={driver.data}
            isClickable={false}
            onDelete={() => 
                navigate("/data/drivers")
            }
        />
    );
}