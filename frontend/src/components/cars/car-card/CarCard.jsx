import { Card, Button, Space, Typography, Divider, Modal } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDeleteCar } from '../../../hooks/carHooks';
import UpdateCarForm from './UpdateCarForm';

export default function CarCard({ car, isClickable = true, onDelete }) {
    const [isUpdateOpen, setIsUpdateOpen] = useState(false);

    const deleteCar = useDeleteCar();

    const deleteHandler = () => Modal.confirm({
        title: 'Удалить автомобиль?',
        content: 'Это действие нельзя отменить',
        okText: 'Удалить',
        cancelText: 'Отмена',
        onOk: () => deleteCar.mutate(car.id, {
            onSuccess: onDelete
        })
    });

    const { Text } = Typography;

    return (
        <Card
            title={
                isClickable ? (
                    <Link to={`/data/cars/${car.id}`} >
                        {`${car.brand} ${car.model}`}
                    </ Link>
                ) : (
                    <div>{`${car.brand} ${car.model}`}</div>
                )
            }
            style={{
                boxShadow: '0 5px 12px rgb(0, 0, 0, 0.3)',
                border: 'none',
            }}
            extra={
                <Space>
                    <Button icon={<EditOutlined />} onClick={() => setIsUpdateOpen(prev => !prev)}>
                        Изменить
                    </Button>

                    <Button
                        icon={<DeleteOutlined />}
                        danger
                        onClick={deleteHandler}
                        loading={deleteCar.isPending}
                    >
                        Удалить
                    </Button>
                </Space>
            }
        >
            <div>
                <Text type="secondary">
                    Регистрационный номер: <Text copyable>{car.licensePlate}</Text>
                </Text>
            </div>
            <div>
                <Text type="secondary">
                    Ширина кузова: <Text>{car.bodyWidth}</Text>
                </Text>
            </div>
            <div>
                <Text type="secondary">
                    Длина кузова: <Text>{car.bodyLength}</Text>
                </Text>
            </div>
            <div>
                <Text type="secondary">
                    Высота кузова: <Text>{car.bodyHeight}</Text>
                </Text>
            </div>
            <div>
                <Text type="secondary">
                    Грузоподъёмность: <Text>{car.cargoCapacity}</Text>
                </Text>
            </div>

            {isUpdateOpen && (
                <>
                    <Divider orientation="left" />

                    <Card
                        title="Изменить данные автомобиля"
                        style={{
                            boxShadow: '0 5px 12px rgb(0, 0, 0, 0.3)',
                            border: 'none',
                        }}
                    >
                        <UpdateCarForm
                            car={car}
                        />
                    </Card>
                </>

            )}

        </Card>
    );
}