import { Form, Input, Button } from 'antd';
import { useCreateCar } from '../../hooks/carHooks';

export default function CreateCarForm() {
    const [form] = Form.useForm();

    const createCar = useCreateCar();

    const finishHandler = (newData) => {
        createCar.mutate(newData);
    };

    return (
        <Form
            form={form}
            layout="vertical"
            onFinish={finishHandler}
        >
            <Form.Item label="Регистрационный номер" name="licensePlate" rules={[{ required: true }]}>
                <Input />
            </Form.Item>
            <Form.Item label="Бренд" name="brand" rules={[{ required: true }]}>
                <Input />
            </Form.Item>
            <Form.Item label="Модель" name="model" rules={[{ required: true }]}>
                <Input />
            </Form.Item>
            <Form.Item label="Ширина кузова" name="bodyWidth" rules={[{ required: true }]}>
                <Input />
            </Form.Item>
            <Form.Item label="Длина кузова" name="bodyLength" rules={[{ required: true }]}>
                <Input />
            </Form.Item>
            <Form.Item label="Высота кузова" name="bodyHeight" rules={[{ required: true }]}>
                <Input />
            </Form.Item>
            <Form.Item label="Грузоподъёмность" name="cargoCapacity" rules={[{ required: true }]}>
                <Input />
            </Form.Item>
            <Form.Item>
                <Button
                    type="primary"
                    htmlType="submit"
                    disabled={createCar.isLoading}
                >
                    Сохранить
                </Button>
            </Form.Item>
        </Form>
    );
}