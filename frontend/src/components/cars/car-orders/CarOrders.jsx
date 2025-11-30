import { useOrdersPageByCar } from "../../../hooks/carHooks";
import { useSearchParams, useOutletContext } from "react-router-dom";
import { Spin, Row, Empty, Pagination, Col } from "antd";
import OrderCard from "../../orders/OrderCard";

export default function CarOrders() {
    const [searchParams, setSearchParams] = useSearchParams();
    const page = parseInt(searchParams.get('page')) || 1;
    const size = parseInt(searchParams.get('size')) || 10;

    const car = useOutletContext();

    const ordersPageByCar = useOrdersPageByCar(car.data?.id, page - 1, size);

    const handlePageChange = (newPage, newSize) => {
        setSearchParams({ page: newPage, size: newSize });
    };

    if (car.isPending || ordersPageByCar.isPending) {
        return <Spin size="large" />;
    }

    if (ordersPageByCar.data.content.length === 0) {
        return <Empty description="Нет данных о заказах" />;
    }

    return (
            <>
                <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
                    {ordersPageByCar.data.content.map(order => (
                        <Col xs={24} key={order.id}>
                            <OrderCard order={order} withCar={false}/>
                        </Col>
                    ))}
                </Row>
    
                <Pagination
                    current={page}
                    pageSize={size}
                    total={ordersPageByCar.data.page.totalElements}
                    onChange={handlePageChange}
                    showSizeChanger
                    pageSizeOptions={['5', '10', '20']}
                    style={{ marginTop: 20 }}
                />
            </>
        );
}