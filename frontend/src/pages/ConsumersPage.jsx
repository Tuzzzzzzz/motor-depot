import { useSearchParams } from "react-router-dom";
import { Spin, Pagination, Row, Col, Space, Button, Card } from "antd";
import ConsumerCard from "../components/consumers/consumer-card/ConsumerCard";
import { useConsumersPage } from "../hooks/consumerHooks";
import { useState } from "react";
import { ExportOutlined, PlusOutlined } from "@ant-design/icons";
import CreateConsumerForm from "../components/consumers/CreateConsumerForm";
import { ENDPOINTS } from "../api/endpoints";
import useExportToFile from "../hooks/useExportToFile";

export default function ConsumersPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const page = parseInt(searchParams.get('page')) || 1;
    const size = parseInt(searchParams.get('size')) || 10;

    const [isCreateFormOpen, setIsCreateFormOpen] = useState(false);

    const consumersPage = useConsumersPage(page - 1, size);

    const exportToHtml = useExportToFile(ENDPOINTS.EXPORT_HTML.CONSUMERS);
    const exportToExcel = useExportToFile(ENDPOINTS.EXPORT_EXCEL.CONSUMERS);

    const handlePageChange = (newPage, newSize) => {
        setSearchParams({ page: newPage, size: newSize });
    };

    if (consumersPage.isPending) return <Spin />;

    return (
        <>
            <Space style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                <Button icon={<PlusOutlined />} type="primary"
                    onClick={() => setIsCreateFormOpen(prev => !prev)}
                >
                    Добавить заказчика
                </Button>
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

            {isCreateFormOpen && (
                <Card
                    title="Добавить нового заказчика"
                    style={{
                        boxShadow: '0 5px 12px rgb(0, 0, 0, 0.3)',
                        border: 'none',
                        marginBottom: 20
                    }}
                >
                    <CreateConsumerForm />
                </Card>
            )}

            <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
                {consumersPage.data.content.map(consumer => (
                    <Col xs={24} key={consumer.id}>
                        <ConsumerCard consumer={consumer} />
                    </Col>
                ))}
            </Row>

            <Pagination
                current={page}
                pageSize={size}
                total={consumersPage.data.page.totalElements}
                onChange={handlePageChange}
                showSizeChanger
                pageSizeOptions={['5', '10', '20']}
                style={{ marginTop: 20 }}
            />
        </>

    );
}