import { Form, Input, Button} from 'antd';
import { useCreateDriver } from '../../hooks/driverHooks';

export default function CreateDriverForm() {
    const [form] = Form.useForm();

    const createDriver = useCreateDriver();

    const finishHandler = (newData) => {
        createDriver.mutate(newData);
    };

    return (
        <Form
            form={form}
            layout="vertical"
            onFinish={finishHandler}
        >
            <Form.Item label="Имя" name="firstname" rules={[{ required: true }]}>
                <Input />
            </Form.Item>
            <Form.Item label="Фамилия" name="lastname" rules={[{ required: true }]}>
                <Input />
            </Form.Item>
            <Form.Item label="Отчество" name="surname" rules={[{ required: true }]}>
                <Input />
            </Form.Item>
            <Form.Item label="Телефон" name="phoneNumber" rules={[{ required: true }]}>
                <Input />
            </Form.Item>
            <Form.Item label="Email" name="email" rules={[{ required: true, type: 'email' }]}>
                <Input />
            </Form.Item>
            <Form.Item>
                    <Button
                        type="primary"
                        htmlType="submit"
                        loading={createDriver.isPending}
                    >
                        Сохранить
                    </Button>
            </Form.Item>
        </Form>
    );
}