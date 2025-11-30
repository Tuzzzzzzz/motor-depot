import { useSearchParams } from "react-router-dom";
import { Spin, Pagination, Row, Col, Space, Button, Card } from "antd";
import DriverCard from "../components/drivers/driver-card/DriverCard";
import { useDriversPage } from "../hooks/driverHooks";
import { useState } from "react";
import { ExportOutlined, PlusOutlined } from "@ant-design/icons";
import CreateDriverForm from "../components/drivers/CreateDriverForm";
import { ENDPOINTS } from "../api/endpoints";
import useExportToFile from "../hooks/useExportToFile";

export default function DriversPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const page = parseInt(searchParams.get('page')) || 1;
    const size = parseInt(searchParams.get('size')) || 10;

    const [isCreateFormOpen, setIsCreateFormOpen] = useState(false);

    const driversPage = useDriversPage(page - 1, size);

    const exportToHtml = useExportToFile(ENDPOINTS.EXPORT_HTML.DRIVERS);
    const exportToExcel = useExportToFile(ENDPOINTS.EXPORT_EXCEL.DRIVERS);

    const handlePageChange = (newPage, newSize) => {
        setSearchParams({ page: newPage, size: newSize });
    };

    if (driversPage.isPending) return <Spin />;

    return (
        <>
            <Space style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                <Button icon={<PlusOutlined />} type="primary"
                    onClick={() => setIsCreateFormOpen(prev => !prev)}
                >
                    Добавить водителя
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
                    title="Добавить нового водителя"
                    style={{
                        boxShadow: '0 5px 12px rgb(0, 0, 0, 0.3)',
                        border: 'none',
                        marginBottom: 20
                    }}
                >
                    <CreateDriverForm />
                </Card>
            )}

            <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
                {driversPage.data.content.map(driver => (
                    <Col xs={24} key={driver.id}>
                        <DriverCard driver={driver} />
                    </Col>
                ))}
            </Row>

            <Pagination
                current={page}
                pageSize={size}
                total={driversPage.data.page.totalElements}
                onChange={handlePageChange}
                showSizeChanger
                pageSizeOptions={['5', '10', '20']}
                style={{ marginTop: 20 }}
            />
        </>

    );
}