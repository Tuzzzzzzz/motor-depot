import { useQuery } from "@tanstack/react-query";
import { fetchAll, fetchById, deleteEntity, updateEntity, createEntity, findTechnicalServicesByMechanicId } from "../api/api";
import { ENDPOINTS } from "../api/endpoints";
import notifer from "../utils/notifer";
import { useQueryClient, useMutation } from "@tanstack/react-query";

export function useMechanicsPage(page, size) {
    return useQuery({
        queryKey: ['mechanics', page, size],
        queryFn: () => fetchAll(ENDPOINTS.MECHANICS, page, size),
        keepPreviousData: true,
    });
}

export function useMechanic(mechanicId) {
    return useQuery({
        queryKey: ['mechanic', mechanicId],
        queryFn: () => fetchById(ENDPOINTS.MECHANICS, mechanicId),
        enabled: !!mechanicId,
    });
}

export function useTechnicalServicesPageByMechanic(mechanicId, page, size) {
    return useQuery({
        queryKey: ['technical-services', 'by-mechanic', mechanicId],
        queryFn: () => findTechnicalServicesByMechanicId(mechanicId, page, size),
        enabled: !!mechanicId,
        keepPreviousData: true,
    });
}

export function useCreateMechanic() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (newData) => createEntity(ENDPOINTS.MECHANICS, newData),
        onSuccess: () => {
            queryClient.invalidateQueries(['mechanics']);
            notifer.success('Механик создан');
        },
        onError: (error) => {
            notifer.error('Ошибка при создании механика', error);
        }
    })
}

export function useUpdateMechanic() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ mechanicId, updatedData }) => updateEntity(ENDPOINTS.MECHANICS, mechanicId, updatedData),
        onSuccess: (_, { mechanicId }) => {
            queryClient.invalidateQueries(['mechanic', mechanicId]);
            queryClient.invalidateQueries(['mechanics']);
            notifer.success('Данные механика обновлены');
        },
        onError: (error) => {
            notifer.error('Ошибка при обновлении механика', error);
        }
    })
}

export function useDeleteMechanic() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (mechanicId) => deleteEntity(ENDPOINTS.MECHANICS, mechanicId),
        onSuccess: () => {
            queryClient.invalidateQueries(['mechanics']);
            notifer.success('Механик удалён');
        },
        onError: () => {
            notifer.error('Ошибка при удалении механика', error);
        }
    })
}