import { Card, Button, Space, Typography, Divider, Modal } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import AttachedCarsList from './AttachedCarsList';
import UpdateDriverForm from './UpdateDriverForm';
import AttachCarModal from './AttachCarModal';
import { useDeleteDriver } from '../../../hooks/driverHooks';

export default function DriverCard({ driver, isClickable = true, onDelete }) {
    const [isAttachedCarsOpen, setIsAttachedCarsOpen] = useState(false);
    const [isUpdateOpen, setIsUpdateOpen] = useState(false);
    const [isAttachCarModalOpen, setIsAttachCarModalOpen] = useState(false);


    const deleteDriver = useDeleteDriver();

    const deleteHandler = () => Modal.confirm({
        title: 'Удалить водителя?',
        content: 'Это действие нельзя отменить',
        okText: 'Удалить',
        cancelText: 'Отмена',
        onOk: () => deleteDriver.mutate(driver.id, {
            onSuccess: onDelete
        })
    });

    const { Text } = Typography;

    return (
        <Card
            title={
                isClickable ? (
                    <Link to={`/data/drivers/${driver.id}`}>
                        {`${driver.firstname} ${driver.lastname} ${driver.surname}`}
                    </ Link>
                ) : (
                    <div>{`${driver.firstname} ${driver.lastname} ${driver.surname}`}</div>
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
                    <Button type="primary" onClick={() => setIsAttachedCarsOpen(prev => !prev)}>
                        Прикреплённые автомобили
                    </Button>
                    <Button
                        icon={<DeleteOutlined />}
                        danger
                        onClick={deleteHandler}
                        loading={deleteDriver.isPending}
                    >
                        Удалить
                    </Button>
                </Space>
            }
        >
            <div>
                <Text type="secondary">
                    Телефон: <Text copyable>{driver.phoneNumber}</Text>
                </Text>
            </div>
            <div>
                <Text type="secondary">
                    Email: <Text copyable>{driver.email}</Text>
                </Text>
            </div>

            {isUpdateOpen && (
                <>
                    <Divider orientation="left" />

                    <Card
                        title="Изменить данные водителя"
                        style={{
                            boxShadow: '0 5px 12px rgb(0, 0, 0, 0.3)',
                            border: 'none',
                        }}
                    >
                        <UpdateDriverForm
                            driver={driver}
                        />
                    </Card>
                </>

            )}

            {isAttachedCarsOpen && (
                <>
                    <Divider orientation="left" />

                    <Card
                        title="Изменить прикреплённые автомобили"
                        style={{
                            boxShadow: '0 5px 12px rgb(0, 0, 0, 0.3)',
                            border: 'none',
                        }}
                    >
                        <Button
                            type='primary'
                            icon={<PlusOutlined />}
                            onClick={() => setIsAttachCarModalOpen(true)}
                            style={{ marginBottom: 16 }}
                        >
                            Прикрепить автомобиль
                        </Button>

                        <AttachedCarsList
                            driver={driver}
                        />
                    </Card>
                </>
            )}

            <AttachCarModal
                isModalOpen={isAttachCarModalOpen}
                setIsModalOpen={setIsAttachCarModalOpen}
                driver={driver}
            />
        </Card>
    );
}