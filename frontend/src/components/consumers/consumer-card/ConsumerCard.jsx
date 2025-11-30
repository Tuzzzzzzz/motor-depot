import { Card, Button, Space, Typography, Divider, Modal } from 'antd';
import { EditOutlined, DeleteOutlined, TruckOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDeleteConsumer } from '../../../hooks/consumerHooks';
import UpdateConsumerForm from './UpdateConsumerForm';
import CreateOrderForm from '../../orders/CreateOrderForm';

export default function ConsumerCard({ consumer, isClickable = true, onDelete }) {
    const [isUpdateOpen, setIsUpdateOpen] = useState(false);

    const [isCreateOrderModalOpen, setIsCreateOrderModalOpen] = useState(false);

    const deleteConsumer = useDeleteConsumer();

    const deleteHandler = () => Modal.confirm({
        title: 'Удалить заказчика?',
        content: 'Это действие нельзя отменить',
        okText: 'Удалить',
        cancelText: 'Отмена',
        onOk: () => deleteConsumer.mutate(consumer.id, {
            onSuccess: onDelete
        })
    });

    const { Text } = Typography;

    return (
        <Card
            title={
                isClickable ? (
                    <Link to={`/data/consumers/${consumer.id}`} >
                        {`${consumer.firstname} ${consumer.lastname} ${consumer.surname}`}
                    </ Link>
                ) : (
                    <div>{`${consumer.firstname} ${consumer.lastname} ${consumer.surname}`}</div>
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

                    <Button type='primary' icon={<TruckOutlined />} onClick={() => setIsCreateOrderModalOpen(true)}>
                        Создать заказ
                    </Button>

                    <Button
                        icon={<DeleteOutlined />}
                        danger
                        onClick={deleteHandler}
                        loading={deleteConsumer.isPending}
                    >
                        Удалить
                    </Button>
                </Space>
            }
        >
            <div>
                <Text type="secondary">
                    Телефон: <Text copyable>{consumer.phoneNumber}</Text>
                </Text>
            </div>
            <div>
                <Text type="secondary">
                    Email: <Text copyable>{consumer.email}</Text>
                </Text>
            </div>

            {isUpdateOpen && (
                <>
                    <Divider orientation="left" />

                    <Card
                        title="Изменить данные заказчика"
                        style={{
                            boxShadow: '0 5px 12px rgb(0, 0, 0, 0.3)',
                            border: 'none',
                        }}
                    >
                        <UpdateConsumerForm
                            consumer={consumer}
                        />
                    </Card>
                </>

            )}

            <CreateOrderForm
                isModalOpen={isCreateOrderModalOpen}
                setIsModalOpen={setIsCreateOrderModalOpen}
                consumer={consumer}
            />

        </Card>
    );
}