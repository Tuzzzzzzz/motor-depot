import { useState, useEffect, useMemo } from 'react';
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
import { useUpdateOrder } from '../../hooks/orderHooks';
import { isEqual } from 'lodash';

moment.locale('ru');

const { TextArea } = Input;

export default function UpdateOrderForm({ isModalOpen, setIsModalOpen, consumer, order }) {
    const [form] = Form.useForm();
    const [isChooseCarDriverPairModalOpen, setIsChooseCarDriverPairModal] = useState(false);
    const [carDriverPair, setCarDriverPair] = useState({});
    const [initialValues, setInitialValues] = useState(null);

    const updateOrder = useUpdateOrder();

    useEffect(() => {
        if (isModalOpen && order) {
            const initialFormValues = {
                departurePlace: order.departurePlace,
                arrivalPlace: order.arrivalPlace,
                weight: order.weight,
                width: order.width,
                height: order.height,
                length: order.length,
                cost: order.cost,
                departureTime: moment(order.departureTime),
                arrivalTime: moment(order.arrivalTime)
            };

            form.setFieldsValue(initialFormValues);

            setInitialValues({
                ...initialFormValues, 
                car: order.car,
                driver: order.driver 
            });

            setCarDriverPair({
                car: order.car,
                driver: order.driver
            });
        }
    }, [isModalOpen, order, form]);

    const currentInput = Form.useWatch([], form);

    useEffect(() => {
        if (initialValues?.car?.id === carDriverPair?.car?.id && initialValues?.driver?.id === carDriverPair?.driver?.id){
            const dependentFieldsChanged = ['width', 'height', 'length', 'weight', 'departureTime', 'arrivalTime'].some(field => {
                return !isEqual(initialValues?.[field], currentInput?.[field]);
            });

            if (dependentFieldsChanged && (carDriverPair.car || carDriverPair.driver)) {
                setCarDriverPair({});
                message.warning('Пара автомобиль-водитель сброшена из-за изменения параметров');
            }
        }
    }, [currentInput, initialValues, carDriverPair]);


    const isChanged = useMemo(() =>{
        return !isEqual(initialValues, {...currentInput, ...carDriverPair})
    }, [initialValues, currentInput, carDriverPair]);

    const handleSubmit = (values) => {
        if (!isChanged) {
            message.warning('Нет изменений для сохранения');
            return;
        }

        if (Object.keys(carDriverPair).length === 0) {
            message.error('Пожалуйста, выберите машину и водителя');
            return;
        }

        const updatedData = {
            departurePlace: values.departurePlace,
            arrivalPlace: values.arrivalPlace,
            weight: values.weight,
            width: values.width,
            height: values.height,
            length: values.length,
            cost: values.cost,
            consumerId: order.consumer.id,
            driverId: carDriverPair.driver.id,
            carId: carDriverPair.car.id,
            departureTime: values.departureTime.format("YYYY-MM-DDTHH:mm:ss"),
            arrivalTime: values.arrivalTime.format("YYYY-MM-DDTHH:mm:ss")
        };


        updateOrder.mutate({orderId: order.id, updatedData}, {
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
            title="Редактирование заказа"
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
                    <span style={{ color: 'red' }}>Автомобиль и водитель не выбраны</span>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24 }}>
                    <Button
                        type="primary"
                        onClick={handleOpenPairModal}
                    >
                        Изменить машину и водителя
                    </Button>

                    <Button
                        htmlType='submit'
                        type="primary"
                        loading={updateOrder.isPending}
                        icon={<CheckOutlined />}
                        disabled={!isChanged}
                    >
                        Сохранить изменения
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