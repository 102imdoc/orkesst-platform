import { z } from 'zod'

export const contractSchemas = {
    create: z.object({
        empresaClienteId: z.string().uuid(),
        name: z.string().min(3),
        billingCycleDay: z.number().min(1).max(31),
        totalFinancialLimit: z.number().min(0),
        readjustmentDate: z.coerce.date(),
    }),

    addService: z.object({
        name: z.string().min(3), 
        billingType: z.enum(["FIXED", "UNITARY", "VARIABLE"]),
        contratoId: z.string().uuid(),
        servicoCatalogoId: z.string().uuid(),
        price: z.number().positive(),
        billingRuleId: z.string().uuid(),
    }),

    suspend: z.object({
        contractId: z.string().uuid(),
        reason: z.string().optional(),
    })
}

export const billingSchemas = {
    registerConsumption: z.object({
        contratoId: z.string().uuid(),
        servicoCatalogoId: z.string().uuid(),
        userId: z.string(), // ID do usuário ou agente
        metadata: z.record(z.string(), z.any()).optional(),
    })
}
