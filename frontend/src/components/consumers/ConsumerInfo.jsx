import { useNavigate, useOutletContext } from "react-router-dom";
import ConsumerCard from "./consumer-card/ConsumerCard";
import { Spin } from "antd";

export default function ConsumerInfo() {
    const consumer = useOutletContext();
    const navigate = useNavigate();

    if (consumer.isPending) return <Spin size="large" />;

    return (
        <ConsumerCard
            consumer={consumer.data}
            isClickable={false}
            onDelete={() =>
                navigate("/data/consumers")
            }
        />
    );
}