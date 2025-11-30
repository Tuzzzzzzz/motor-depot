import { useMechanic } from "../hooks/mechanicHooks"
import { useLocation, useNavigate, useParams, Outlet } from "react-router-dom";
import { Tabs } from "antd";

export default function MechanicsDetailPage() {
    const { id } = useParams();
    const numId = Number(id);
    const navigate = useNavigate();
    const location = useLocation();

    const mechanic = useMechanic(numId);

    const items = [
        {
            key: `/data/mechanics/${id}`,
            label: 'Основная информация',
        },
        {
            key: `/data/mechanics/${id}/technical-services`,
            label: 'Технические обслуживания',
        },
    ];

    const activeTab = [...items]
        .sort((a, b) => b.key.length - a.key.length)
        .find(item =>
            location.pathname.startsWith(item.key)
        )?.key || '';

    return (
        <>
            <Tabs
                activeKey={activeTab}
                items={items}
                onChange={(key) => navigate(key)}
            />

            <Outlet context={mechanic} />
        </>
    );
}