import { useNavigate, useOutletContext } from "react-router-dom";
import CarCard from "./car-card/CarCard";
import { Spin } from "antd";

export default function CarInfo() {
    const car = useOutletContext();
    const navigate = useNavigate();

    if (car.isPending) return <Spin size="large" />;

    return (
        <CarCard
            car={car.data}
            isClickable={false}
            onDelete={() =>
                navigate("/data/cars")
            }
        />
    )
}