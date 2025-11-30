import { useCar } from "../hooks/carHooks"
import { useLocation, useNavigate, useParams, Outlet } from "react-router-dom";
import { Tabs } from "antd";

export default function CarDetailPage() {
    const { id } = useParams();
    const numId = Number(id);
    const navigate = useNavigate();
    const location = useLocation();

    const car = useCar(numId);

    const items = [
        {
            key: `/data/cars/${id}`,
            label: 'Основная информация',
        },
        {
            key: `/data/cars/${id}/orders`,
            label: 'Заказы',
        },
        {
            key: `/data/cars/${id}/technical-services`,
            label: 'Техобслуживания'
        }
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

            <Outlet context={car} />
        </>
    )
}