import { $Enums } from '@prisma/client'

export type ContractStatus = $Enums.ContratoStatus

export interface CreateContractInput {
    empresaClienteId: string
    name: string
    billingCycleDay: number
    readjustmentDate: Date
    totalFinancialLimit: number
}

export interface AddServiceInput {
    name: string
    billingType: string
    contratoId: string
    servicoCatalogoId: string
    price: number
    billingRuleId: string
}
