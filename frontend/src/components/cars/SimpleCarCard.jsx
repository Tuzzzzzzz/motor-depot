import { Descriptions, Card } from "antd";

export default function SimpleCarCard({car, extra}) {
    return (
        <Card
            title={
                `${car.brand} ${car.model}`
            }
            style={{
                boxShadow: '0 5px 12px rgb(0, 0, 0, 0.3)',
                border: 'none',
            }}
            extra={
                <>{extra}</>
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
    );
}