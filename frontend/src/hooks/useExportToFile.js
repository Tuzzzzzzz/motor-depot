import { useQuery } from "@tanstack/react-query"
import { exportToFile } from "../api/api"

export default function useExportToFile(endpoint){
    return useQuery({
        queryKey: ['file-download', endpoint],
        queryFn: () => exportToFile(endpoint),
        enabled: false,
    });
} 