import { Card, Descriptions, Space } from "antd";


export default function CarDriverPairCard({ pair, extra }) {
    return (
        <Card
            size="small"
            style={{
                boxShadow: '0 5px 12px rgb(0, 0, 0, 0.3)',
                border: 'none',
            }}
            title={
                "Возможная комбинация"
            }
            extra={
                <>{extra}</>
            }
        >
            <Space >
                <Card size="small">
                    <Descriptions size="small" column={1} title="Автомобиль">
                        <Descriptions.Item label="Регистрационый номер">
                            {pair.car.licensePlate}
                        </Descriptions.Item>

                        <Descriptions.Item label="Длина кузова">
                            <span style={{ whiteSpace: 'nowrap' }}>
                                {pair.car.bodyLength} см
                            </span>
                        </Descriptions.Item>

                        <Descriptions.Item label="Ширина кузова">
                            <span style={{ whiteSpace: 'nowrap' }}>
                                {pair.car.bodyWidth} см
                            </span>
                        </Descriptions.Item>

                        <Descriptions.Item label="Высота кузова">
                            <span style={{ whiteSpace: 'nowrap' }}>
                                {pair.car.bodyHeight} см
                            </span>
                        </Descriptions.Item>

                        <Descriptions.Item label="Грузоподъёмность">
                            <span style={{ whiteSpace: 'nowrap' }}>
                                {pair.car.cargoCapacity} кг
                            </span>
                        </Descriptions.Item>
                    </Descriptions>
                </Card>
                
                <Card size="small">
                    <Descriptions size="small" column={1} title="Водитель">
                        <Descriptions.Item label="Фамилия">
                            {pair.driver.lastname}
                        </Descriptions.Item>

                        <Descriptions.Item label="Имя">
                            {pair.driver.firstname}
                        </Descriptions.Item>

                        <Descriptions.Item label="Отчество">
                            {pair.driver.surname}
                        </Descriptions.Item>

                        <Descriptions.Item label="Телефон">
                            {pair.driver.phoneNumber}
                        </Descriptions.Item>

                        <Descriptions.Item label="Email">
                            {pair.driver.email}
                        </Descriptions.Item>
                    </Descriptions>
                </Card>
            </Space>
        </Card>
    );
}