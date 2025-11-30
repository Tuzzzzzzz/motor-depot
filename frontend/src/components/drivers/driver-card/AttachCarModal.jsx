import { Modal, Row, Col, Card, Button, Descriptions } from 'antd';
import { Pagination, Skeleton } from 'antd';
import { useCarsPage } from '../../../hooks/carHooks'
import { useState } from 'react';
import { useAttachCarToDriver, useCarsByDriver, useDetachCarFromDriver } from '../../../hooks/driverHooks';
import { Link } from 'react-router-dom';
import SimpleCarCard from '../../cars/SimpleCarCard';

export default function AttachCarModal({
    isModalOpen,
    setIsModalOpen,
    driver
}) {
    const [pagination, setPagination] = useState({
        page: 1,
        size: 5,
    });

    const carsPage = useCarsPage(pagination.page - 1, pagination.size);

    const attachedCars = useCarsByDriver(driver.id);

    const pageChangeHandler = (newPage, newSize) => {
        setPagination({
            page: newPage,
            size: newSize,
        });
    }

    const attachCar = useAttachCarToDriver();

    const detachCar = useDetachCarFromDriver();

    const skeletonItems = Array(pagination.size).fill(null);

    return (
        <Modal
            title="Выберите автомобиль"
            open={isModalOpen}
            onCancel={() => setIsModalOpen(false)}
            footer={null}
            width={600}
        >
            <Row gutter={[16, 16]}>
                {(carsPage.isPending || attachedCars.isPending) ? (
                    skeletonItems.map((_, index) => (
                        <Col xs={24} key={`skeleton-${index}`}>
                            <Card>
                                <Skeleton active paragraph={{ rows: 5 }} />
                            </Card>
                        </Col>
                    ))
                ) : (
                    carsPage.data.content.map(car => (
                        <Col xs={24} key={car.id}>
                            <SimpleCarCard
                                car={car}
                                extra={
                                    attachedCars.data.some(attached => attached.id === car.id) ? (
                                        <Button danger
                                            onClick={() => detachCar.mutate({ driverId: driver.id, carId: car.id })}
                                            loading={detachCar.isPending}
                                        >
                                            Открепить
                                        </Button>
                                    ) : (
                                        <Button type="primary"
                                            onClick={() => attachCar.mutate({ driverId: driver.id, carId: car.id })}
                                            loading={attachCar.isPending}
                                        >
                                            Привязать
                                        </Button>
                                    )
                                }
                            />
                        </Col>
                    ))
                )}
            </Row>

            <Pagination
                style={{ marginTop: 16 }}
                current={pagination.page}
                pageSize={pagination.size}
                total={carsPage.data?.page.totalElements || 0}
                onChange={pageChangeHandler}
                showSizeChanger
                pageSizeOptions={['5', '10', '20']}
            />


        </Modal>
    );
}