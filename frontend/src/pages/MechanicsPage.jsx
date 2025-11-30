import { useSearchParams } from "react-router-dom";
import { Spin, Pagination, Row, Col, Space, Button, Card } from "antd";
import MechanicCard from "../components/mechanics/mechanic-card/MechanicCard";
import { useMechanicsPage } from "../hooks/mechanicHooks";
import { useState } from "react";
import { ExportOutlined, PlusOutlined } from "@ant-design/icons";
import CreateMechanicForm from "../components/mechanics/CreateMechanicForm";
import { ENDPOINTS } from "../api/endpoints";
import useExportToFile from "../hooks/useExportToFile";

export default function MechanicsPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const page = parseInt(searchParams.get('page')) || 1;
    const size = parseInt(searchParams.get('size')) || 10;

    const [isCreateFormOpen, setIsCreateFormOpen] = useState(false);

    const mechanicsPage = useMechanicsPage(page - 1, size);

    const exportToHtml = useExportToFile(ENDPOINTS.EXPORT_HTML.MECHANICS);
    const exportToExcel = useExportToFile(ENDPOINTS.EXPORT_EXCEL.MECHANICS);

    const handlePageChange = (newPage, newSize) => {
        setSearchParams({ page: newPage, size: newSize });
    };

    if (mechanicsPage.isPending) return <Spin />;

    return (
        <>
            <Space style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                <Button icon={<PlusOutlined />} type="primary"
                    onClick={() => setIsCreateFormOpen(prev => !prev)}
                >
                    Добавить механика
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
                    <CreateMechanicForm />
                </Card>
            )}

            <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
                {mechanicsPage.data.content.map(mechanic => (
                    <Col xs={24} key={mechanic.id}>
                        <MechanicCard mechanic={mechanic} />
                    </Col>
                ))}
            </Row>

            <Pagination
                current={page}
                pageSize={size}
                total={mechanicsPage.data.page.totalElements}
                onChange={handlePageChange}
                showSizeChanger
                pageSizeOptions={['5', '10', '20']}
                style={{ marginTop: 20 }}
            />
        </>

    );
}