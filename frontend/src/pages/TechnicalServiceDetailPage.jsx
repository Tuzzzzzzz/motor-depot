import { useNavigate, useParams } from "react-router-dom";
import { useTechnicalService } from "../hooks/technicalServicesHooks";
import TechnicalServiceCard from "../components/technical-services/TechnicalServiceCard";
import { Spin } from "antd";

export default function TechnicalServiceDetailPage() {
    const { id } = useParams();
    const numId = Number(id);
    const navigate = useNavigate();

    const ts = useTechnicalService(numId);

    if (ts.isPending) return <Spin size="large" />

    return (
        <TechnicalServiceCard
            technicalService={ts.data}
            isClickable={false}
            onDelete={
                () => navigate("/data/technical-services")
            }
        />
    );
}