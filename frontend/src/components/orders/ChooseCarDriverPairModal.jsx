import { useCarDriverPairsByCargoParameters } from "../../hooks/orderHooks";
import { Modal, Row, Col, Card, Skeleton, Button, Descriptions, Divider, Pagination, Empty } from "antd";
import { useState } from "react";
import CarDriverPairCard from "./CarDriverPairCard";

export default function ChooseCarDriverPairModal({
    carDriverPair,
    setCarDriverPair,
    isModalOpen,
    setIsModalOpen,
    parameters
}) {
    const [pagination, setPagination] = useState({
        page: 1,
        size: 5,
    });

    const awailablePairs = useCarDriverPairsByCargoParameters(parameters, pagination.page - 1, pagination.size)

    const pageChangeHandler = (newPage, newSize) => {
        setPagination({
            page: newPage,
            size: newSize,
        });
    }

    const skeletonItems = Array(pagination.size).fill(null);

    return (
        <Modal
            title="Выберите пару автомобиль-водитель"
            open={isModalOpen}
            onCancel={() => setIsModalOpen(false)}
            footer={null}
            width={700}
        >
            <Row gutter={[16, 16]}>
                {awailablePairs.isPending ? (
                    skeletonItems.map((_, index) => (
                        <Col xs={24} key={`skeleton-${index}`}>
                            <Card>
                                <Skeleton active paragraph={{ rows: 5 }} />
                            </Card>
                        </Col>
                    ))
                ) : (
                    awailablePairs.data.content.length === 0 ? (
                        <Empty description="Для данных параметров ничего не найдено" />
                    ) : (
                        awailablePairs.data.content.map(pair => (
                            <Col xs={24} key={[pair.car.id, pair.driver.id]}>
                                <CarDriverPairCard
                                    pair={pair}
                                    extra={
                                        <Button type="primary"
                                            disabled={
                                                carDriverPair?.car?.id === pair.car.id &&
                                                carDriverPair?.driver?.id === pair.driver.id
                                            }
                                            onClick={
                                                () => {
                                                    setCarDriverPair(pair)
                                                    setIsModalOpen(false)
                                                }
                                            }
                                        >
                                            Выбрать
                                        </Button>
                                    }
                                />
                            </Col>
                        ))
                    )
                )}
            </Row>

            <Pagination
                style={{ marginTop: 16 }}
                current={pagination.page}
                pageSize={pagination.size}
                total={awailablePairs.data?.page.totalElements || 0}
                onChange={pageChangeHandler}
                showSizeChanger
                pageSizeOptions={['5', '10', '20']}
            />


        </Modal>
    );
}