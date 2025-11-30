import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createEntity, deleteEntity, fetchAll, fetchById} from "../api/api";
import { ENDPOINTS } from "../api/endpoints";
import notifer from "../utils/notifer";

export function useTechnicalServicesPage(page, size) {
    return useQuery({
        queryKey: ['technical-services', page, size],
        queryFn: () => fetchAll(ENDPOINTS.TECHNICAL_SERVICES, page, size),
        keepPreviousData: true,
    });
}

export function useTechnicalService(tsId) {
    return useQuery({
        queryKey: ['technical-service', tsId],
        queryFn: () => fetchById(ENDPOINTS.TECHNICAL_SERVICES, tsId),
        enabled: !!tsId,
    });
}

export function useCreateTechnicalService() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (newData) => createEntity(ENDPOINTS.TECHNICAL_SERVICES, newData),
        onSuccess: () => {
            queryClient.invalidateQueries(['technical-services']);
            notifer.success('Техническое обслуживание создано');
        },
        onError: (error) => {
            notifer.error('Ошибка при создании технического обслуживания', error);
        }
    })
}

export function useDeleteTechnicalService() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (tsId) => deleteEntity(ENDPOINTS.TECHNICAL_SERVICES, tsId),
        onSuccess: () => {
            queryClient.invalidateQueries(['technical-services']);
            notifer.success('Техническое обслуживание удалёно');
        },
        onError: (error) => {
            notifer.error('Ошибка при удалении технического обслуживания', error);
        }
    })
}