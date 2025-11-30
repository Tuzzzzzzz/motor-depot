import { useOrdersPageByConsumer } from "../../../hooks/consumerHooks";
import { useSearchParams, useOutletContext } from "react-router-dom";
import { Spin, Row, Empty, Pagination, Col } from "antd";
import OrderCard from "../../orders/OrderCard";

export default function ConsumerOrders() {
    const [searchParams, setSearchParams] = useSearchParams();
    const page = parseInt(searchParams.get('page')) || 1;
    const size = parseInt(searchParams.get('size')) || 10;

    const consumer = useOutletContext();
    
    const ordersPageByConsumer = useOrdersPageByConsumer(consumer.data?.id, page - 1, size);
    console.log(ordersPageByConsumer)

    const handlePageChange = (newPage, newSize) => {
        setSearchParams({ page: newPage, size: newSize });
    };

    if (consumer.isPending || ordersPageByConsumer.isPending) {
        return <Spin size="large" />;
    }

    if (ordersPageByConsumer.data.content.length === 0) {
        return <Empty description="Нет данных о заказах" />;
    }

    return (
        <>
            <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
                {ordersPageByConsumer.data.content.map(order => (
                    <Col xs={24} key={order.id}>
                        <OrderCard order={order} withConsumer={false} />
                    </Col>
                ))}
            </Row>

            <Pagination
                current={page}
                pageSize={size}
                total={ordersPageByConsumer.data.page.totalElements}
                onChange={handlePageChange}
                showSizeChanger
                pageSizeOptions={['5', '10', '20']}
                style={{ marginTop: 20 }}
            />
        </>
    );
}