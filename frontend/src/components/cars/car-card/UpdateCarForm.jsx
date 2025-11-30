import { Form, Input, Space, Button } from "antd";
import { useUpdateCar } from "../../../hooks/carHooks";
import { useState, useMemo, useEffect } from "react";
import { isEqual } from "lodash";

export default function UpdateCarForm({ car }) {

    const [form] = Form.useForm();

    const updateCar = useUpdateCar();

    const [lastSavedCar, setLastSavedCar] = useState(
        {
            licensePlate: car.licensePlate,
        }
    );

    const currentInput = Form.useWatch([], form);

    const isChanged = useMemo(() => !isEqual(lastSavedCar, currentInput), [lastSavedCar, currentInput]);

    useEffect(() => {
        form.setFieldsValue(lastSavedCar);
    }, [lastSavedCar]);

    const reset = () => form.setFieldsValue(lastSavedCar);

    const finishHandler = (updatedData) => {
        updateCar.mutate({carId: car.id, updatedData}, {
            onSuccess: () => {
                setLastSavedCar(updatedData)
            }
        });
    };

    return (
        <Form
            form={form}
            layout="vertical"
            onFinish={finishHandler}
        >
            <Form.Item label="Регистрационный метод" name="licensePlate" rules={[{ required: true }]}>
                <Input />
            </Form.Item>
            <Form.Item>
                <Space>
                    <Button
                        type="primary"
                        htmlType="submit"
                        disabled={!isChanged}
                        loading={updateCar.isFetching}
                    >
                        Сохранить
                    </Button>

                    <Button
                        htmlType="button"
                        onClick={reset}
                        disabled={!isChanged || updateCar.isLoading}
                    >
                        Сбросить
                    </Button>
                </Space>
            </Form.Item>
        </Form>
    );
}