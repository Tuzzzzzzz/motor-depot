import { useCarDriverPairsPage } from "../hooks/carDriverPairHooks";
import useExportToFile from "../hooks/useExportToFile";
import { useSearchParams } from "react-router-dom";
import { Spin, Pagination, Row, Col, Space, Button } from "antd";
import { ExportOutlined, DeleteOutlined } from "@ant-design/icons";
import { ENDPOINTS } from "../api/endpoints";
import CarDriverPairCard from "../components/orders/CarDriverPairCard";
import { useDetachCarFromDriver } from "../hooks/driverHooks";

export default function CarDriverPairsPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const page = parseInt(searchParams.get('page')) || 1;
    const size = parseInt(searchParams.get('size')) || 10;

    const pairsPage = useCarDriverPairsPage(page - 1, size);

    const detachCar = useDetachCarFromDriver();

    const exportToHtml = useExportToFile(ENDPOINTS.EXPORT_HTML.CAR_DRIVER_PAIRS);
    const exportToExcel = useExportToFile(ENDPOINTS.EXPORT_EXCEL.CAR_DRIVER_PAIRS);

    const handlePageChange = (newPage, newSize) => {
        setSearchParams({ page: newPage, size: newSize });
    };

    if (pairsPage.isPending) return <Spin size="large" />;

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
                {pairsPage.data.content.map(pair => (
                    <Col xs={24} key={[pair.driver.id, pair.car.id]}>
                        <CarDriverPairCard
                            pair={pair}
                            extra={ 
                                <Button
                                    icon={<DeleteOutlined />}
                                    danger
                                    onClick={() => detachCar.mutate({ driverId: pair.driver.id, carId: pair.car.id })}
                                    loading={detachCar.isPending}
                                >
                                    Удалить
                                </Button>
                            }
                        />
                    </Col>
                ))}
            </Row>

            <Pagination
                current={page}
                pageSize={size}
                total={pairsPage.data.page.totalElements}
                onChange={handlePageChange}
                showSizeChanger
                pageSizeOptions={['5', '10', '20']}
                style={{ marginTop: 20 }}
            />
        </>

    );
}