import { Card, Button, Space, Typography, Divider, Modal } from 'antd';
import { EditOutlined, DeleteOutlined, ToolOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDeleteMechanic } from '../../../hooks/mechanicHooks'
import UpdateMechanicForm from './UpdateMechanicForm';
import CreateTechnicalServicesForm from './CreateTechnicalServiceForm';

export default function MechanicCard({ mechanic, isClickable = true, onDelete }) {
    const [isUpdateOpen, setIsUpdateOpen] = useState(false);

    const [isCreateTSModalOpen, setIsCreateTSModalOpen] = useState(false);

    const deleteMechanic = useDeleteMechanic();

    const deleteHandler = () => Modal.confirm({
        title: 'Удалить механика?',
        content: 'Это действие нельзя отменить',
        okText: 'Удалить',
        cancelText: 'Отмена',
        onOk: () => deleteMechanic.mutate(mechanic.id, {
            onSuccess: onDelete
        })
    });

    const { Text } = Typography;

    return (
        <Card
            title={
                isClickable ? (
                    <Link to={`/data/mechanics/${mechanic.id}`} >
                        {`${mechanic.firstname} ${mechanic.lastname} ${mechanic.surname}`}
                    </ Link>
                ) : (
                    <div>{`${mechanic.firstname} ${mechanic.lastname} ${mechanic.surname}`}</div>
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

                    <Button type="primary" icon={<ToolOutlined />} onClick={() => setIsCreateTSModalOpen(true)}>
                        Добавить техническое обслуживание
                    </Button>

                    <Button
                        icon={<DeleteOutlined />}
                        danger
                        onClick={deleteHandler}
                        loading={deleteMechanic.isPending}
                    >
                        Удалить
                    </Button>
                </Space>
            }
        >
            <div>
                <Text type="secondary">
                    Телефон: <Text copyable>{mechanic.phoneNumber}</Text>
                </Text>
            </div>
            <div>
                <Text type="secondary">
                    Email: <Text copyable>{mechanic.email}</Text>
                </Text>
            </div>

            {isUpdateOpen && (
                <>
                    <Divider orientation="left" />

                    <Card
                        title="Изменить данные механика"
                        style={{
                            boxShadow: '0 5px 12px rgb(0, 0, 0, 0.3)',
                            border: 'none',
                        }}
                    >
                        <UpdateMechanicForm
                            mechanic={mechanic}
                        />
                    </Card>
                </>

            )}

            <CreateTechnicalServicesForm
                mechanic={mechanic}
                isModalOpen={isCreateTSModalOpen}
                setIsModalOpen={setIsCreateTSModalOpen}
            />

        </Card>
    );
}