import { useQuery } from "@tanstack/react-query";
import { fetchAll, fetchById, deleteEntity, updateEntity, createEntity, findOrdersByConsumerId } from "../api/api";
import { ENDPOINTS } from "../api/endpoints";
import notifer from "../utils/notifer";
import { useQueryClient, useMutation } from "@tanstack/react-query";

export function useConsumersPage(page, size) {
    return useQuery({
        queryKey: ['consumers', page, size],
        queryFn: () => fetchAll(ENDPOINTS.CONSUMERS, page, size),
        keepPreviousData: true,
    });
}

export function useConsumer(consumerId) {
    return useQuery({
        queryKey: ['consumer', consumerId],
        queryFn: () => fetchById(ENDPOINTS.CONSUMERS, consumerId),
        enabled: !!consumerId,
    });
}

export function useOrdersPageByConsumer(consumerId, page, size) {
    return useQuery({
        queryKey: ['orders', 'by-consumer', consumerId],
        queryFn: () => findOrdersByConsumerId(consumerId, page, size),
        enabled: !!consumerId,
        keepPreviousData: true,
    });
}

export function useCreateConsumer() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (newData) => createEntity(ENDPOINTS.CONSUMERS, newData),
        onSuccess: () => {
            queryClient.invalidateQueries(['cars']);
            notifer.success('Заказчик создан');
        },
        onError: (error) => {
            notifer.error('Ошибка при создании заказчика', error);
        }
    })
}

export function useUpdateConsumer() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({consumerId, updatedData}) => updateEntity(ENDPOINTS.CONSUMERS, consumerId, updatedData),
        onSuccess: (_, {consumerId}) => {
            queryClient.invalidateQueries(['consumer', consumerId]);
            queryClient.invalidateQueries(['consumers']);
            notifer.success('Данные заказчика обновлены');
        },
        onError: (error) => {
            notifer.error('Ошибка при обновлении заказчика', error);
        }
    })
}

export function useDeleteConsumer() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (consumerId) => deleteEntity(ENDPOINTS.CONSUMERS, consumerId),
        onSuccess: () => {
            queryClient.invalidateQueries(['consumers']);
            notifer.success('Заказчик удалён');
        },
        onError: () => {
            notifer.error('Ошибка при удалении заказчик', error);
        }
    })
}