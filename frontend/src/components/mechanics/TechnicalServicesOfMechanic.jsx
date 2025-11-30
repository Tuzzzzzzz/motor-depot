import { useSearchParams, useOutletContext } from "react-router-dom";
import { Spin, Row, Empty, Pagination, Col } from "antd";
import { useTechnicalServicesPageByMechanic } from "../../hooks/mechanicHooks"
import TechnicalServiceCard from "../technical-services/TechnicalServiceCard"

export default function TechnicalServicesOfMechanic() {
    const [searchParams, setSearchParams] = useSearchParams();
    const page = parseInt(searchParams.get('page')) || 1;
    const size = parseInt(searchParams.get('size')) || 10;

    const mechanic = useOutletContext();

    const technicalServicesPage = useTechnicalServicesPageByMechanic(mechanic.data?.id, page - 1, size);

    const handlePageChange = (newPage, newSize) => {
        setSearchParams({ page: newPage, size: newSize });
    };

    if (mechanic.isPending || technicalServicesPage.isPending) {
        return <Spin size="large" />;
    }

    if (technicalServicesPage.data.content.length === 0) {
        return <Empty description="Нет данных о заказах" />;
    }

    return (
        <>
            <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
                {technicalServicesPage.data.content.map(ts => (
                    <Col xs={24} key={ts.id}>
                        <TechnicalServiceCard technicalService={ts} withMechanic={false} />
                    </Col>
                ))}
            </Row>

            <Pagination
                current={page}
                pageSize={size}
                total={technicalServicesPage.data.page.totalElements}
                onChange={handlePageChange}
                showSizeChanger
                pageSizeOptions={['5', '10', '20']}
                style={{ marginTop: 20 }}
            />
        </>
    );
}