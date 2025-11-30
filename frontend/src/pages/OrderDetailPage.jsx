import { useNavigate, useParams } from "react-router-dom";
import { useOrder } from "../hooks/orderHooks"
import OrderCard from "../components/orders/OrderCard"
import { Spin } from "antd";

export default function OrderDetailPage() {
    const { id } = useParams();
    const numId = Number(id);
    const navigate = useNavigate();

    const order = useOrder(numId);

    if (order.isPending) return <Spin size="large" />

    return (
        <OrderCard
            order={order.data}
            isClickable={false}
            onDelete={ 
                () => navigate("/data/orders")
            }
        />
    );
}