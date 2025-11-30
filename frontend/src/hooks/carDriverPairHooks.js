import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { ENDPOINTS } from "../api/endpoints";
import { fetchAll } from "../api/api";


export function useCarDriverPairsPage(page, size) {
    return useQuery({
        queryKey: ['car-driver-pairs', page, size],
        queryFn: () => fetchAll(ENDPOINTS.CAR_DRIVER_PAIRS, page, size),
        keepPreviousData: true,
    });
}