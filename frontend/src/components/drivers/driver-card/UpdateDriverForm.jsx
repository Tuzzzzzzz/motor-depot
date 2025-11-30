import { Form, Input, Button, Space } from 'antd';
import { useUpdateDriver } from '../../../hooks/driverHooks'; 
import { useEffect, useMemo, useState } from 'react';
import { isEqual } from 'lodash';

export default function UpdateDriverForm({ driver }) {

    const [form] = Form.useForm();

    const updateDriver = useUpdateDriver();

    const [lastSavedDriver, setLastSavedDriver] = useState(
        {
            firstname: driver.firstname,
            lastname: driver.lastname,
            surname: driver.surname,
            phoneNumber: driver.phoneNumber,
            email: driver.email
        }
    );

    const currentInput = Form.useWatch([], form);

    const isChanged = useMemo(() => !isEqual(lastSavedDriver, currentInput), [lastSavedDriver, currentInput]);

    useEffect(() => {
        form.setFieldsValue(lastSavedDriver);
    }, [lastSavedDriver]);

    const reset = () => form.setFieldsValue(lastSavedDriver);

    const finishHandler = (updatedData) => {
        updateDriver.mutate({driverId: driver.id, updatedData}, {
            onSuccess: () => {
                setLastSavedDriver(updatedData)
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
                        loading={updateDriver.isPending}
                    >
                        Сохранить
                    </Button>

                    <Button 
                        htmlType="button" 
                        onClick={reset} 
                        disabled={!isChanged || updateDriver.isPending}
                    >
                        Сбросить
                    </Button>
                </Space>
            </Form.Item>
        </Form>
    );
}