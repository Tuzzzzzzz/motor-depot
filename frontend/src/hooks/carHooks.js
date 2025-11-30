import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createEntity, deleteEntity, fetchAll, fetchById, findOrdersByCarId, findTechnicalServicesByCarId, updateEntity } from "../api/api";
import { ENDPOINTS } from "../api/endpoints";
import notifer from "../utils/notifer";

export function useCarsPage(page, size) {
    return useQuery({
        queryKey: ['cars', page, size],
        queryFn: () => fetchAll(ENDPOINTS.CARS, page, size),
        keepPreviousData: true,
    });
}

export function useCar(carId) {
    return useQuery({
        queryKey: ['car', carId],
        queryFn: () => fetchById(ENDPOINTS.CARS, carId),
        enabled: !!carId,
    });
}

export function useTechnicalServicesPageByCar(carId, page, size) {
    return useQuery({
        queryKey: ['technical-services', 'by-car', carId],
        queryFn: () => findTechnicalServicesByCarId(carId, page, size),
        enabled: !!carId,
        keepPreviousData: true,
    });
}

export function useOrdersPageByCar(carId, page, size) {
    return useQuery({
        queryKey: ['orders', 'by-car', carId],
        queryFn: () => findOrdersByCarId(carId, page, size),
        enabled: !!carId,
        keepPreviousData: true,
    });
}

export function useCreateCar() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (newData) => createEntity(ENDPOINTS.CARS, newData),
        onSuccess: () => {
            queryClient.invalidateQueries(['cars']);
            notifer.success('Автомобиль создан');
        },
        onError: (error) => {
            notifer.error('Ошибка при создании автомобиля', error);
        }
    })
}

export function useUpdateCar() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({carId, updatedData}) => updateEntity(ENDPOINTS.CARS, carId, updatedData),
        onSuccess: (_, {carId}) => {
            queryClient.invalidateQueries(['car', carId]);
            queryClient.invalidateQueries(['cars']);
            notifer.success('Данные автомобиля обновлены');
        },
        onError: (error) => {
            notifer.error('Ошибка при обновлении автомобиля', error);
        }
    })
}

export function useDeleteCar() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (carId) => deleteEntity(ENDPOINTS.CARS, carId),
        onSuccess: () => {
            queryClient.invalidateQueries(['cars']);
            notifer.success('Автомобиль удалён');
        },
        onError: (error) => {
            notifer.error('Ошибка при удалении автомобиля', error);
        }
    })
}