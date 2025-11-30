import { useNavigate, useOutletContext } from "react-router-dom";
import MechanicCard from "./mechanic-card/MechanicCard";
import { Spin } from "antd";

export default function MechanicInfo() {
    const mechanic = useOutletContext();
    const navigate = useNavigate();

    if (mechanic.isPending) return <Spin size="large" />;

    return (
        <MechanicCard
            mechanic={mechanic.data}
            isClickable={false}
            onDelete={() =>
                navigate("/data/mechanics")
            }
        />
    );
}