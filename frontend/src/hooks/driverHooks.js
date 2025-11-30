import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchAll, fetchById, attachCarToDriver, detachCarFromDriver, createEntity, updateEntity, deleteEntity, findCarsByDriverId, findOrdersByDriverId } from '../api/api';
import { ENDPOINTS } from '../api/endpoints';
import notifer from '../utils/notifer';

export function useDriversPage(page, size) {
    return useQuery({
        queryKey: ['drivers', page, size],
        queryFn: () => fetchAll(ENDPOINTS.DRIVERS, page, size),
        keepPreviousData: true,
    });
}

export function useDriver(driverId) {
    return useQuery({
        queryKey: ['driver', driverId],
        queryFn: () => fetchById(ENDPOINTS.DRIVERS, driverId),
        enabled: !!driverId,
    });
}

export function useCarsByDriver(driverId) {
    return useQuery({
        queryKey: ['cars', 'by-driver', driverId],
        queryFn: () => findCarsByDriverId(driverId),
        enabled: !!driverId,
    });
}

export function useOrdersPageByDriver(driverId, page, size) {
    return useQuery({
        queryKey: ['orders', 'by-driver', driverId],
        queryFn: () => findOrdersByDriverId(driverId, page, size),
        enabled: !!driverId,
        keepPreviousData: true,
    });
}

export function useAttachCarToDriver() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({driverId, carId}) => attachCarToDriver(driverId, carId),
        onSuccess: (_, {driverId}) => {
            queryClient.invalidateQueries(['cars', 'by-driver', driverId]);
            notifer.success('Автомобиль привязан к водителю');
        },
        onError: (error) => {
            notifer.error('Ошибка при привязке автомобиля к водителю', error);
        }
    });
}

export function useDetachCarFromDriver() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({driverId, carId}) => detachCarFromDriver(driverId, carId),
        onSuccess: (_, {driverId}) => {
            queryClient.invalidateQueries(['cars', 'by-driver', driverId]);
            notifer.success('Автомобиль откреплён от водителя');
        },
        onError: (error) => {
            notifer.error('Ошибка при откреплении автомобиля от водителя', error);
        }
    });
}

export function useCreateDriver() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (newDriverData) => createEntity(ENDPOINTS.DRIVERS, newDriverData),
        onSuccess: () => {
            queryClient.invalidateQueries(['drivers']);
            notifer.success('Водитель создан');
        },
        onError: (error) => {
            notifer.error('Ошибка при создании водителя', error);
        }
    });
}

export function useUpdateDriver() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({driverId, updatedData}) => updateEntity(ENDPOINTS.DRIVERS, driverId, updatedData),
        onSuccess: (_, {driverId}) => {
            queryClient.invalidateQueries(['driver', driverId]);
            queryClient.invalidateQueries(['drivers']);
            notifer.success('Данные водителя обновлены');
        },
        onError: (error) => {
            notifer.error('Ошибка при обновлении водителя', error);
        }
    });
}

export function useDeleteDriver() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (driverId) => deleteEntity(ENDPOINTS.DRIVERS, driverId),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['drivers']});            

            notifer.success('Водитель удалён');        
        },
        onError: (error) => {
            notifer.error('Ошибка при удалении водителя', error);
        }
    });
}