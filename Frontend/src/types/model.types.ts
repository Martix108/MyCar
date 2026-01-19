export interface Model {
    id: number
    name: string
    brandId: number
    brandName?: string | null
}

export interface CreateModelData {
    name: string
    brandId: number
}