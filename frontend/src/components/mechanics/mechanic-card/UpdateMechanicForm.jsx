import { Form, Input, Space, Button } from "antd";
import { useUpdateMechanic } from "../../../hooks/mechanicHooks";
import { useState, useMemo, useEffect } from "react";
import { isEqual } from "lodash";

export default function UpdateMechanicForm({ mechanic }) {

    const [form] = Form.useForm();

    const updateMechanic = useUpdateMechanic();

    const [lastSavedMechanic, setLastSavedMechanic] = useState(
        {
            firstname: mechanic.firstname,
            lastname: mechanic.lastname,
            surname: mechanic.surname,
            phoneNumber: mechanic.phoneNumber,
            email: mechanic.email
        }
    );

    const currentInput = Form.useWatch([], form);

    const isChanged = useMemo(() => !isEqual(lastSavedMechanic, currentInput), [lastSavedMechanic, currentInput]);

    useEffect(() => {
        form.setFieldsValue(lastSavedMechanic);
    }, [lastSavedMechanic]);

    const reset = () => form.setFieldsValue(lastSavedMechanic);

    const finishHandler = (updatedData) => {
        updateMechanic.mutate({ mechanicId: mechanic.id, updatedData }, {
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
                        loading={updateMechanic.isPending}
                    >
                        Сохранить
                    </Button>

                    <Button
                        htmlType="button"
                        onClick={reset}
                        disabled={!isChanged || updateMechanic.isPending}
                    >
                        Сбросить
                    </Button>
                </Space>
            </Form.Item>
        </Form>
    );
}