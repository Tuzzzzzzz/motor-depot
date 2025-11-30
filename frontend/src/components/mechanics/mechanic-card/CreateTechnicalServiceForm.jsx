import { useState } from 'react';
import {
    Form,
    Input,
    Button,
    Modal,
    message,
    DatePicker
} from 'antd';
import { CheckOutlined } from '@ant-design/icons';
import moment from 'moment';
import 'moment/locale/ru';
import locale from 'antd/es/date-picker/locale/ru_RU';
import { useCreateTechnicalService } from '../../../hooks/technicalServicesHooks'
import SimpleCarCard from '../../cars/SimpleCarCard';
import ChooseCarModal from '../../technical-services/ChooseCarModal';

moment.locale('ru');

const { TextArea } = Input;

export default function CreateTechnicalServicesForm({ isModalOpen, setIsModalOpen, mechanic }) {
    const [form] = Form.useForm();
    const [isChooseCarModalOpen, setChooseCarModalOpen] = useState(false);
    const [choosedCar, setChoosedCar] = useState(null);

    const createTS = useCreateTechnicalService();

    const handleSubmit = (values) => {
        if (!choosedCar) {
            message.error('Пожалуйста, выберите машину');
            return;
        }

        const newData = {
            mechanicId: mechanic.id,
            carId: choosedCar.id,
            serviceStartTime: values.serviceStartTime,
            serviceEndTime: values.serviceEndTime,
            description: values.description
        };

        createTS.mutate(newData, {
            onSuccess: handleClose
        });
    };

    const handleClose = () => {
        form.resetFields();
        setChoosedCar(null);
        setIsModalOpen(false);
    };

    return (
        <Modal
            title="Создание технического обслуживания"
            open={isModalOpen}
            onCancel={handleClose}
            footer={null}
            width={800}
        >
            <Form form={form} layout="vertical" onFinish={handleSubmit}>
                <Form.Item
                    name="serviceStartTime"
                    label="Время начала"
                    rules={[{ required: true, message: 'Обязательное поле' }]}
                >
                    <DatePicker
                        locale={locale}
                        showTime
                        format="YYYY-MM-DD HH:mm"
                        style={{ width: '100%' }}
                    />
                </Form.Item>

                <Form.Item
                    name="serviceEndTime"
                    label="Время прибытия"
                    rules={[{ required: true, message: 'Обязательное поле' }]}
                >
                    <DatePicker
                        locale={locale}
                        showTime
                        format="YYYY-MM-DD HH:mm"
                        style={{ width: '100%' }}
                    />
                </Form.Item>

                <Form.Item
                    name="description"
                    label="Описание"
                    rules={[{ required: true, message: 'Обязательное поле' }]}
                >
                    <TextArea rows={1} />
                </Form.Item>

                {choosedCar ? (
                    <SimpleCarCard car={choosedCar} />
                ) : (
                    <span style={{ color: 'red' }}>Автомобиль не выбран</span>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24 }}>
                    <Button
                        type="primary"
                        onClick={() => setChooseCarModalOpen(true)}
                    >
                        Выбрать машину
                    </Button>

                    <Button
                        htmlType='submit'
                        type="primary"
                        loading={createTS.isPending}
                        icon={<CheckOutlined />}
                    >
                        Создать техническое обслуживание
                    </Button>
                </div>
            </Form>

            <ChooseCarModal
                isModalOpen={isChooseCarModalOpen}
                setIsModalOpen={setChooseCarModalOpen}
                setChoosedCar={setChoosedCar}
                choosedCar={choosedCar}
            />
        </Modal>
    );
};