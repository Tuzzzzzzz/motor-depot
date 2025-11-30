import { useState } from "react";
import Card from "antd/es/card/Card";
import { Space, Button, Modal, Row, Col } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import UpdateOrderForm from "./UpdateOrderForm";
import { useDeleteOrder } from "../../hooks/orderHooks";
import Typography from "antd/es/typography/Typography";

export default function OrderCard({
    order,
    isClickable = true,
    onDelete,
    withCar = true,
    withDriver = true,
    withConsumer = true
}) {
    const deleteOrder = useDeleteOrder();

    const deleteHandler =
        () => Modal.confirm({
            title: 'Удалить заказ?',
            content: 'Это действие нельзя отменить',
            okText: 'Удалить',
            cancelText: 'Отмена',
            onOk: () => deleteOrder.mutate(order.id, {
                onSuccess: onDelete
            })
        });

    const { Text } = Typography;

    const renderSection = (title, fields) => (

        <Card
            size="small"
            style={{
                boxShadow: '0 5px 12px rgb(0, 0, 0, 0.3)',
                border: 'none',
            }}
            title={title}
        >
            {fields.map(({ label, value }) => (
                <div key={label} style={{ marginBottom: 8 }}>
                    <Text type="secondary">{label}: </Text>
                    <Text>{value}</Text>
                </div>
            ))}
        </Card>

    );

    const formatDate = (date) => new Date(date).toLocaleString();

    const [isUpdateOrderModalOpen, setIsUpdateOrderModalOpen] = useState(false);

    return (
        <Card
            title={
                isClickable ? (
                    <Link to={`/data/orders/${order.id}`}>
                        {`Заказ №${order.id}`}
                    </Link>
                ) : (
                    `Заказ №${order.id}`
                )
            }
            style={{
                boxShadow: '0 5px 12px rgb(0, 0, 0, 0.3)',
                border: 'none',
            }}
            extra={
                <Space>
                    <Button
                        icon={<EditOutlined />}
                        onClick={() => setIsUpdateOrderModalOpen(true)}
                    >
                        Изменить
                    </Button>
                    <Button
                        icon={<DeleteOutlined />}
                        danger
                        onClick={deleteHandler}
                        loading={deleteOrder.isPending}
                    >
                        Удалить
                    </Button>
                </Space>
            }
        >
            <Row gutter={[16, 16]} >
                {withConsumer && (
                    <Col>
                        {renderSection(
                            <Link to={`/data/consumers/${order.consumer.id}`} >{'Заказчик'}</Link>,
                            [
                                { label: 'ФИО', value: `${order.consumer.lastname} ${order.consumer.firstname} ${order.consumer.surname || ''}`.trim() },
                                { label: 'Контактный телефон', value: order.consumer.phoneNumber },
                                { label: 'Email', value: order.consumer.email },
                            ])}
                    </Col>
                )}

                <Col>
                    {renderSection('Детали заказа', [
                        { label: 'Создан', value: formatDate(order.createdAt) },
                        { label: 'Стоимость', value: `${order.cost} ₽` },
                        { label: 'Отправление', value: `${order.departurePlace} | ${formatDate(order.departureTime)}` },
                        { label: 'Назначение', value: `${order.arrivalPlace} | ${formatDate(order.arrivalTime)}` },
                    ])}
                </Col>

                <Col>
                    {renderSection('Груз', [
                        { label: 'Ширина', value: `${order.width} см` },
                        { label: 'Длина', value: `${order.length} см` },
                        { label: 'Высота', value: `${order.height} см` },
                        { label: 'Вес', value: `${order.weight} кг` },
                    ])}
                </Col>

                {withCar && (
                    <Col>
                        {renderSection(
                            <Link to={`/data/cars/${order.car.id}`}>{'Автомобиль'}</Link>,
                            [
                                { label: 'Марка', value: order.car.brand },
                                { label: 'Модель', value: order.car.model },
                                { label: 'Госномер', value: order.car.licensePlate },
                                { label: 'Ширина кузова', value: `${order.car.bodyWidth} см` },
                                { label: 'Длина кузова', value: `${order.car.bodyLength} см` },
                                { label: 'Высота кузова', value: `${order.car.bodyHeight} см` },
                                { label: 'Грузоподъёмность', value: `${order.car.cargoCapacity} кг` },
                            ])}
                    </Col>
                )}

                {withDriver && (
                    <Col>
                        {renderSection(
                            <Link to={`/data/drivers/${order.driver.id}`}>{'Водитель'}</Link>,
                            [
                                { label: 'ФИО', value: `${order.driver.lastname} ${order.driver.firstname} ${order.driver.surname || ''}`.trim() },
                                { label: 'Контактный телефон', value: order.driver.phoneNumber },
                                { label: 'Email', value: order.driver.email },
                            ])}
                    </Col>
                )}




            </Row>


            <UpdateOrderForm
                isModalOpen={isUpdateOrderModalOpen}
                setIsModalOpen={setIsUpdateOrderModalOpen}
                order={order}
            />
        </Card>
    );
}