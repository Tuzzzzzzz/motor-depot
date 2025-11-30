import { useOrdersPageByDriver } from "../../../hooks/driverHooks";
import { useSearchParams, useOutletContext } from "react-router-dom";
import { Spin, Row, Empty, Pagination, Col } from "antd";
import OrderCard from "../../orders/OrderCard";

export default function DriverOrders() {
    const [searchParams, setSearchParams] = useSearchParams();
    const page = parseInt(searchParams.get('page')) || 1;
    const size = parseInt(searchParams.get('size')) || 10;

    const driver = useOutletContext();

    const ordersPageByDriver = useOrdersPageByDriver(driver.data?.id, page - 1, size);

    const handlePageChange = (newPage, newSize) => {
        setSearchParams({ page: newPage, size: newSize });
    };

    if (driver.isPending || ordersPageByDriver.isPending) {
        return <Spin size="large"/>;
    }

    if (ordersPageByDriver.data.content.length === 0) {
        return <Empty description="Нет данных о заказах" />;
    }

    return (
        <>
            <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
                {ordersPageByDriver.data.content.map(order => (
                    <Col xs={24} key={order.id}>
                        <OrderCard order={order} withDriver={false}/>
                    </Col>
                ))}
            </Row>

            <Pagination
                current={page}
                pageSize={size}
                total={ordersPageByDriver.data.page.totalElements}
                onChange={handlePageChange}
                showSizeChanger
                pageSizeOptions={['5', '10', '20']}
                style={{ marginTop: 20 }}
            />
        </>
    );
}