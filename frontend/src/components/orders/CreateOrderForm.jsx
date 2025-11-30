import { useState } from 'react';
import {
    Form,
    Input,
    InputNumber,
    Button,
    Modal,
    message,
    Space,
    DatePicker
} from 'antd';
import { CheckOutlined } from '@ant-design/icons';
import moment from 'moment';
import 'moment/locale/ru'; 
import locale from 'antd/es/date-picker/locale/ru_RU'; 
import ChooseCarDriverModal from './ChooseCarDriverPairModal';
import CarDriverPairCard from './CarDriverPairCard';
import { useCreateOrder } from '../../hooks/orderHooks';

moment.locale('ru');

const { TextArea } = Input;

export default function CreateOrderForm({ isModalOpen, setIsModalOpen, consumer }) {
    const [form] = Form.useForm();
    const [isChooseCarDriverPairModalOpen, setIsChooseCarDriverPairModal] = useState(false);
    const [carDriverPair, setCarDriverPair] = useState({});

    const createOrder = useCreateOrder();

    const handleSubmit = (values) => {
        if (Object.keys(carDriverPair).length === 0) {
            message.error('Пожалуйста, выберите машину и водителя');
            return;
        }

        const newData = {
            departurePlace: values.departurePlace,
            arrivalPlace: values.arrivalPlace,
            weight: values.weight,
            width: values.width,
            height: values.height,
            length: values.length,
            cost: values.cost,
            consumerId: consumer.id,
            driverId: carDriverPair.driver.id,
            carId: carDriverPair.car.id,
            departureTime: values.departureTime.format("YYYY-MM-DDTHH:mm:ss"),
            arrivalTime: values.arrivalTime.format("YYYY-MM-DDTHH:mm:ss")
        };


        createOrder.mutate(newData, {
            onSuccess: handleClose
        });
    };

    const handleClose = () => {
        form.resetFields();
        setCarDriverPair({});
        setIsModalOpen(false);
    };

    const handleOpenPairModal = () => {
        form.validateFields(['width', 'height', 'length', 'weight', 'departureTime', 'arrivalTime'])
            .then(() => {
                setIsChooseCarDriverPairModal(true);
            })
            .catch(error => {
                message.error('Заполните выделенные поля для подбора автомобилей и водителей');
            });
    };

    return (
        <Modal
            title="Создание заказа"
            open={isModalOpen}
            onCancel={handleClose}
            footer={null}
            width={800}
        >
            <Form form={form} layout="vertical" onFinish={handleSubmit}>
                <Form.Item
                    name="departurePlace"
                    label="Место отправления"
                    rules={[{ required: true, message: 'Обязательное поле' }]}
                >
                    <TextArea rows={1} />
                </Form.Item>

                <Form.Item
                    name="arrivalPlace"
                    label="Место прибытия"
                    rules={[{ required: true, message: 'Обязательное поле' }]}
                >
                    <TextArea rows={1} />
                </Form.Item>

                <Form.Item
                    name="departureTime"
                    label="Время отправления"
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
                    name="arrivalTime"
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

                <Space size={12} style={{ width: '100%' }}>
                    <Form.Item
                        name="weight"
                        label="Вес (кг)"
                        rules={[{ required: true, message: 'Обязательное поле' }]}
                    >
                        <InputNumber min={1} style={{ width: '100%' }} />
                    </Form.Item>

                    <Form.Item
                        name="width"
                        label="Ширина (см)"
                        rules={[{ required: true, message: 'Обязательное поле' }]}
                    >
                        <InputNumber min={1} style={{ width: '100%' }} />
                    </Form.Item>

                    <Form.Item
                        name="height"
                        label="Высота (см)"
                        rules={[{ required: true, message: 'Обязательное поле' }]}
                    >
                        <InputNumber min={1} style={{ width: '100%' }} />
                    </Form.Item>

                    <Form.Item
                        name="length"
                        label="Длина (см)"
                        rules={[{ required: true, message: 'Обязательное поле' }]}
                    >
                        <InputNumber min={1} style={{ width: '100%' }} />
                    </Form.Item>
                </Space>

                <Form.Item
                    name="cost"
                    label="Стоимость (рубли)"
                    rules={[{ required: true, message: 'Обязательное поле' }]}
                >
                    <InputNumber min={1} style={{ width: '100%' }} />
                </Form.Item>

                {Object.keys(carDriverPair).length > 0 ? (
                    <CarDriverPairCard pair={carDriverPair} />
                ) : (
                    <span style={{color: 'red'}}>Автомобиль и водитель не выбраны</span>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24 }}>
                    <Button
                        type="primary"
                        onClick={handleOpenPairModal}
                    >
                        Выбрать машину и водителя
                    </Button>

                    <Button
                        htmlType='submit'
                        type="primary"
                        loading={createOrder.isPending}
                        icon={<CheckOutlined />}
                    >
                        Создать заказ
                    </Button>
                </div>
            </Form>

            <ChooseCarDriverModal
                carDriverPair={carDriverPair}
                setCarDriverPair={setCarDriverPair}
                isModalOpen={isChooseCarDriverPairModalOpen}
                setIsModalOpen={setIsChooseCarDriverPairModal}
                parameters={form.getFieldsValue(['width', 'height', 'length', 'weight', 'departureTime', 'arrivalTime'])}
            />
        </Modal>
    );
};