import { useCarsPage } from "../hooks/carHooks";
import { useState } from "react";
import useExportToFile from "../hooks/useExportToFile";
import { useSearchParams } from "react-router-dom";
import { Spin, Pagination, Row, Col, Space, Button, Card } from "antd";
import { ExportOutlined, PlusOutlined } from "@ant-design/icons";
import { ENDPOINTS } from "../api/endpoints";
import CreateCarForm from "../components/cars/CreateCarForm";
import CarCard from "../components/cars/car-card/CarCard";

export default function CarsPage() {

    const [searchParams, setSearchParams] = useSearchParams();
    const page = parseInt(searchParams.get('page')) || 1;
    const size = parseInt(searchParams.get('size')) || 10;

    const [isCreateFormOpen, setIsCreateFormOpen] = useState(false);

    const carsPage = useCarsPage(page - 1, size);

    const exportToHtml = useExportToFile(ENDPOINTS.EXPORT_HTML.CARS);
    const exportToExcel = useExportToFile(ENDPOINTS.EXPORT_EXCEL.CARS);

    const handlePageChange = (newPage, newSize) => {
        setSearchParams({ page: newPage, size: newSize });
    };

    if (carsPage.isPending) return <Spin size="large"/>;

    return (
        <>
            <Space style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                <Button icon={<PlusOutlined />} type="primary"
                    onClick={() => setIsCreateFormOpen(prev => !prev)}
                >
                    Добавить автомобиль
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
                    title="Добавить новый автомобиль"
                    style={{
                        boxShadow: '0 5px 12px rgb(0, 0, 0, 0.3)',
                        border: 'none',
                        marginBottom: 20
                    }}
                >
                    <CreateCarForm />
                </Card>
            )}

            <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
                {carsPage.data.content.map(car => (
                    <Col xs={24} key={car.id}>
                        <CarCard car={car} />
                    </Col>
                ))}
            </Row>

            <Pagination
                current={page}
                pageSize={size}
                total={carsPage.data.page.totalElements}
                onChange={handlePageChange}
                showSizeChanger
                pageSizeOptions={['5', '10', '20']}
                style={{ marginTop: 20 }}
            />
        </>

    );
}