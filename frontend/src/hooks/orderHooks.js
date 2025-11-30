import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteEntity, fetchById, findCarDriverPairsByCargoParameters, createEntity, updateEntity, fetchAll } from "../api/api";
import { ENDPOINTS } from "../api/endpoints";
import notifer from "../utils/notifer";

export function useOrder(orderId){
    return useQuery({
        queryKey: ['order', orderId],
        queryFn: () => fetchById(ENDPOINTS.ORDERS, orderId),
        enabled: !!orderId,
    });
}

export function useOrdersPage(page, size) {
    return useQuery({
        queryKey: ['orders', page, size],
        queryFn: () => fetchAll(ENDPOINTS.ORDERS, page, size),
        keepPreviousData: true,
    });
}

export function useDeleteOrder() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (orderId) => deleteEntity(ENDPOINTS.ORDERS, orderId),
        onSuccess: () => {
            queryClient.invalidateQueries(['orders']);
            notifer.success('Заказ удалён');
        },
        onError: (error) => {
            notifer.error('Ошибка при удалении заказа', error);
        },
    });
}

export function useCreateOrder() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (newData) => createEntity(ENDPOINTS.ORDERS, newData),
        onSuccess: () => {
            queryClient.invalidateQueries(['orders']);
            notifer.success('Заказ создан');
        },
        onError: (error) => {
            notifer.error('Ошибка при создании заказа', error);
        }
    })
}

export function useUpdateOrder() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ orderId, updatedData }) => updateEntity(ENDPOINTS.ORDERS, orderId, updatedData),
        onSuccess: (_, { orderId }) => {
            queryClient.invalidateQueries(['order', orderId]);
            queryClient.invalidateQueries(['orders']);
            notifer.success('Данные заказа обновлены');
        },
        onError: (error) => {
            notifer.error('Ошибка при обновлении заказа', error);
        }
    })
}

export function useCarDriverPairsByCargoParameters(
    {width, height, length, weight, departureTime, arrivalTime},
    page, size
) {
    const parameters = { width, height, length, weight, departureTime, arrivalTime };
    return useQuery({
        queryKey: ['car-driver-pairs', 'by-cargo-parameters', parameters, page, size],
        queryFn: () => findCarDriverPairsByCargoParameters(parameters, page, size),
        keepPreviousData: true
    });
}
