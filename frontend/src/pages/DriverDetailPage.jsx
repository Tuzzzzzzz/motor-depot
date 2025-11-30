import { useDriver } from "../hooks/driverHooks"
import { useLocation, useNavigate, useParams, Outlet } from "react-router-dom";
import { Tabs } from "antd";

export default function DriverDetailPage() {
    const { id } = useParams();
    const numId = Number(id);
    const navigate = useNavigate();
    const location = useLocation();

    const driver = useDriver(numId);

    const items = [
        {
            key: `/data/drivers/${id}`,
            label: 'Основная информация',
        },
        {
            key: `/data/drivers/${id}/orders`,
            label: 'Заказы',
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

            <Outlet context={ driver } />
        </>
    );
}