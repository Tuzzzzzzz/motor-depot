import { Form, Input, Space, Button } from "antd";
import { useUpdateConsumer } from "../../../hooks/consumerHooks";
import { useState, useMemo, useEffect } from "react";
import { isEqual } from "lodash";

export default function UpdateConsumerForm({ consumer }) {

    const [form] = Form.useForm();

    const updateConsumer = useUpdateConsumer();

    const [lastSavedConsumer, setLastSavedConsumer] = useState(
        {
            firstname: consumer.firstname,
            lastname: consumer.lastname,
            surname: consumer.surname,
            phoneNumber: consumer.phoneNumber,
            email: consumer.email
        }
    );

    const currentInput = Form.useWatch([], form);

    const isChanged = useMemo(() => !isEqual(lastSavedConsumer, currentInput), [lastSavedConsumer, currentInput]);

    useEffect(() => {
        form.setFieldsValue(lastSavedConsumer);
    }, [lastSavedConsumer]);

    const reset = () => form.setFieldsValue(lastSavedConsumer);

    const finishHandler = (updatedData) => {
        updateConsumer.mutate({ consumerId: consumer.id, updatedData }, {
            onSuccess: () => {
                setLastSavedConsumer(updatedData)
            }
        });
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
                <Space>
                    <Button
                        type="primary"
                        htmlType="submit"
                        disabled={!isChanged}
                        loading={updateConsumer.isPending}
                    >
                        Сохранить
                    </Button>

                    <Button
                        htmlType="button"
                        onClick={reset}
                        disabled={!isChanged || updateConsumer.isPending}
                    >
                        Сбросить
                    </Button>
                </Space>
            </Form.Item>
        </Form>
    );
}