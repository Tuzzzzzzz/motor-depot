import { useOrdersPage } from "../hooks/orderHooks";
import useExportToFile from "../hooks/useExportToFile";
import { useSearchParams } from "react-router-dom";
import { Spin, Pagination, Row, Col, Space, Button } from "antd";
import { ExportOutlined } from "@ant-design/icons";
import { ENDPOINTS } from "../api/endpoints";
import OrderCard from "../components/orders/OrderCard"

export default function OrdersPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const page = parseInt(searchParams.get('page')) || 1;
    const size = parseInt(searchParams.get('size')) || 10;

    const ordersPage = useOrdersPage(page - 1, size);

    const exportToHtml = useExportToFile(ENDPOINTS.EXPORT_HTML.ORDERS);
    const exportToExcel = useExportToFile(ENDPOINTS.EXPORT_EXCEL.ORDERS);

    const handlePageChange = (newPage, newSize) => {
        setSearchParams({ page: newPage, size: newSize });
    };

    if (ordersPage.isPending) return <Spin size="large" />;

    return (
        <>
            <Space style={{ display: 'flex', justifyContent: 'right', marginBottom: 20 }}>
                <div style={{ display: 'flex', gap: 16 }}>
                    <Button icon={<ExportOutlined />}
                        onClick={() => exportToHtml.refetch()}
                        loading={exportToHtml.isFetching}
                    >
                        html
                    </Button>
                    <Button icon={<ExportOutlined />}
                        onClick={() => exportToExcel.refetch()}
                        loading={exportToExcel.isFetching}
                    >
                        xlsx
                    </Button>
                </div>
            </Space>

            <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
                {ordersPage.data.content.map(order => (
                    <Col xs={24} key={order.id}>
                        <OrderCard order={order} />
                    </Col>
                ))}
            </Row>

            <Pagination
                current={page}
                pageSize={size}
                total={ordersPage.data.page.totalElements}
                onChange={handlePageChange}
                showSizeChanger
                pageSizeOptions={['5', '10', '20']}
                style={{ marginTop: 20 }}
            />
        </>

    );
}