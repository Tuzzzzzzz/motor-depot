import { useConsumer } from "../hooks/consumerHooks"
import { useLocation, useNavigate, useParams, Outlet } from "react-router-dom";
import { Tabs } from "antd";

export default function ConsumerDetailPage() {
    const { id } = useParams();
    const numId = Number(id);
    const navigate = useNavigate();
    const location = useLocation();

    const consumer = useConsumer(numId);

    const items = [
        {
            key: `/data/consumers/${id}`,
            label: 'Основная информация',
        },
        {
            key: `/data/consumers/${id}/orders`,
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

            <Outlet context={consumer} />
        </>
    );
}