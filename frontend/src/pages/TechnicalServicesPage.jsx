import { useState } from "react";
import useExportToFile from "../hooks/useExportToFile";
import { useSearchParams } from "react-router-dom";
import { Spin, Pagination, Row, Col, Space, Button } from "antd";
import { ExportOutlined } from "@ant-design/icons";
import { ENDPOINTS } from "../api/endpoints";
import TechnicalServiceCard from "../components/technical-services/TechnicalServiceCard"
import { useTechnicalServicesPage } from "../hooks/technicalServicesHooks";

export default function TechnicalServicesPage() {

    const [searchParams, setSearchParams] = useSearchParams();
    const page = parseInt(searchParams.get('page')) || 1;
    const size = parseInt(searchParams.get('size')) || 10;

    const [isCreateFormOpen, setIsCreateFormOpen] = useState(false);

    const tsPage = useTechnicalServicesPage(page - 1, size);

    const exportToHtml = useExportToFile(ENDPOINTS.EXPORT_HTML.TECH_SERVICES);
    const exportToExcel = useExportToFile(ENDPOINTS.EXPORT_EXCEL.TECH_SERVICES);

    const handlePageChange = (newPage, newSize) => {
        setSearchParams({ page: newPage, size: newSize });
    };

    if (tsPage.isPending) return <Spin size="large" />;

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
                {tsPage.data.content.map(ts => (
                    <Col xs={24} key={ts.id}>
                        <TechnicalServiceCard technicalService={ts} />
                    </Col>
                ))}
            </Row>

            <Pagination
                current={page}
                pageSize={size}
                total={tsPage.data.page.totalElements}
                onChange={handlePageChange}
                showSizeChanger
                pageSizeOptions={['5', '10', '20']}
                style={{ marginTop: 20 }}
            />
        </>

    );
}