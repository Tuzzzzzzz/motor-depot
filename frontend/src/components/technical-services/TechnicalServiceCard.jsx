import Card from "antd/es/card/Card";
import { Button, Modal, Row, Col } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import Typography from "antd/es/typography/Typography";
import { useDeleteTechnicalService } from "../../hooks/technicalServicesHooks";

export default function TechnicalServiceCard({
    technicalService,
    isClickable = true,
    onDelete,
    withCar = true,
    withMechanic = true
}) {
    const deleteTS = useDeleteTechnicalService();

    const deleteHandler =
        () => Modal.confirm({
            title: 'Удалить техническое обслуживание?',
            content: 'Это действие нельзя отменить',
            okText: 'Удалить',
            cancelText: 'Отмена',
            onOk: () => deleteTS.mutate(technicalService.id, {
                onSuccess: onDelete
            })
        });

    const { Text } = Typography;

    const renderSection = (title, fields) => (

        <Card
            size="small"
            style={{
                boxShadow: '0 5px 12px rgb(0, 0, 0, 0.3)',
                border: 'none',
            }}
            title={title}
        >
            {fields.map(({ label, value }) => (
                <div key={label} style={{ marginBottom: 8 }}>
                    <Text type="secondary">{label}: </Text>
                    <Text>{value}</Text>
                </div>
            ))}
        </Card>

    );

    const formatDate = (date) => new Date(date).toLocaleString();

    return (
        <Card
            title={
                isClickable ? (
                    <Link to={`/data/technical-services/${technicalService.id}`}>
                        {`Техническое обслуживание №${technicalService.id}`}
                    </Link>
                ) : (
                    `Техническое обслуживание №${technicalService.id}`
                )
            }
            style={{
                boxShadow: '0 5px 12px rgb(0, 0, 0, 0.3)',
                border: 'none',
            }}
            extra={
                <Button
                    icon={<DeleteOutlined />}
                    danger
                    onClick={deleteHandler}
                    loading={deleteTS.isPending}
                >
                    Удалить
                </Button>
            }
        >
            <Row gutter={[16, 16]} >
                {withMechanic && (
                    <Col>
                        {renderSection(
                            <Link to={`/data/mechanics/${technicalService.mechanic.id}`} >{'Механик'}</Link>,
                            [
                                { label: 'ФИО', value: `${technicalService.mechanic.lastname} ${technicalService.mechanic.firstname} ${technicalService.mechanic.surname || ''}`.trim() },
                                { label: 'Контактный телефон', value: technicalService.mechanic.phoneNumber },
                                { label: 'Email', value: technicalService.mechanic.email },
                            ])}
                    </Col>
                )}

                <Col>
                    {renderSection('Детали ТО', [
                        { label: 'Создан', value: formatDate(technicalService.reportCreatedAt) },
                        { label: 'Дата начала', value: formatDate(technicalService.serviceStartTime) },
                        { label: 'Дата конца', value: formatDate(technicalService.serviceEndTime) },
                        { label: 'Описание', value: technicalService.description}
                    ])}
                </Col>


                {withCar && (
                    <Col>
                        {renderSection(
                            <Link to={`/data/cars/${technicalService.car.id}`}>{'Автомобиль'}</Link>,
                            [
                                { label: 'Марка', value: technicalService.car.brand },
                                { label: 'Модель', value: technicalService.car.model },
                                { label: 'Госномер', value: technicalService.car.licensePlate },
                                { label: 'Ширина кузова', value: `${technicalService.car.bodyWidth} см` },
                                { label: 'Длина кузова', value: `${technicalService.car.bodyLength} см` },
                                { label: 'Высота кузова', value: `${technicalService.car.bodyHeight} см` },
                                { label: 'Грузоподъёмность', value: `${technicalService.car.cargoCapacity} кг` },
                            ])}
                    </Col>
                )}
            </Row>
        </Card>
    );
}