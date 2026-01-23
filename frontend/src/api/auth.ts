import api from "./index"


export interface HealthResponse {
    status: string
}


export const getHealth = async (): Promise<HealthResponse> => {
    const res = await api.get<HealthResponse>("/v1/health")
    return res.data
}