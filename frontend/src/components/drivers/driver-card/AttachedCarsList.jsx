import { Row, Col, Card, Button, Descriptions, Spin } from 'antd';
import { useCarsByDriver, useDetachCarFromDriver } from '../../../hooks/driverHooks';
import { Link } from 'react-router-dom';

export default function AttachedCarsList({ driver }) {
    const carsByDriver = useCarsByDriver(driver.id);

    const detachCar = useDetachCarFromDriver();

    if (carsByDriver.isPending) return <Spin />;

    return (
        <>
            <Row gutter={[16, 16]} style={{ flexWrap: 'wrap' }}>
                {carsByDriver.data.length > 0 ? (
                    carsByDriver.data.map(car => (
                        <Col span={6} key={car.id}>
                            <Card
                                size="small"
                                title={
                                    <Link to={`/data/cars/${car.id}`}>
                                        {`${car.brand} ${car.model}`}
                                    </Link>
                                }
                                style={{
                                    boxShadow: '0 5px 12px rgb(0, 0, 0, 0.3)',
                                    border: 'none',
                                }}
                                extra={
                                    <Button
                                        danger
                                        size="small"
                                        onClick={() => detachCar.mutate({ driverId: driver.id, carId: car.id })}
                                        loading={detachCar.isPending}
                                    >
                                        Открепить
                                    </Button>
                                }
                            >
                                <Descriptions size="small" column={1}>
                                    <Descriptions.Item label="Регистрационый номер">
                                        {car.licensePlate}
                                    </Descriptions.Item>

                                    <Descriptions.Item label="Длина кузова">
                                        <span style={{ whiteSpace: 'nowrap' }}>
                                            {car.bodyLength} см
                                        </span>
                                    </Descriptions.Item>

                                    <Descriptions.Item label="Ширина кузова">
                                        <span style={{ whiteSpace: 'nowrap' }}>
                                            {car.bodyWidth} см
                                        </span>
                                    </Descriptions.Item>

                                    <Descriptions.Item label="Высота кузова">
                                        <span style={{ whiteSpace: 'nowrap' }}>
                                            {car.bodyHeight} см
                                        </span>
                                    </Descriptions.Item>

                                    <Descriptions.Item label="Грузоподъёмность">
                                        <span style={{ whiteSpace: 'nowrap' }}>
                                            {car.cargoCapacity} кг
                                        </span>
                                    </Descriptions.Item>
                                </Descriptions>
                            </Card>
                        </Col>
                    ))
                ) : (
                    <span>Нет прикреплённых автомобилей</span>
                )}
            </Row>
        </>
    );
}