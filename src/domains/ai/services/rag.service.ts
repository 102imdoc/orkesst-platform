
import { GlobalVectorStore } from '../ingestion/vector-store';
import { CopilotPhrases } from '@/domains/copilot/phrases';
import { BRAND } from '@/config/brand';

export const RAGService = {
    /**
     * Retrieves context and generates an answer (Simulated LLM).
     */
    async ask(query: string, contextId?: string): Promise<{ answer: string; sources: string[] }> {
        console.log(`[RAGService] Processing query: "${query}"`);

        // 1. Retrieve Context
        const docs = await GlobalVectorStore.search(query);
        
        if (docs.length === 0) {
            return {
                answer: `No ${BRAND.name}, não encontrei informações suficientes nos documentos técnicos para responder a essa pergunta com precisão forense.`,
                sources: []
            };
        }

        // 2. Construct Prompt (Mental Model)
        const contextText = docs.map(d => `- ${d.content}`).join('\n');
        console.log(`[RAGService] Retrieved ${docs.length} chunks for context.`);

        // 3. Generate Answer (Mock LLM)
        let answer = '';
        if (query.toLowerCase().includes('ruído') || query.toLowerCase().includes('admissional')) {
            answer = `${CopilotPhrases.intro}\n\nCom base na NR-07 (Item 7.5.1), o exame admissional é obrigatório antes da assunção das atividades. Para riscos físicos como Ruído, deve-se realizar audiometria para garantir a baseline de saúde.`;
        } else {
            answer = `Analisando a base de conhecimento do ${BRAND.name}: ${docs[0].content}\n\n${CopilotPhrases.standardSignoff}`;
        }

        return {
            answer,
            sources: docs.map(d => `Doc: ${d.metadata.sourceId}`)
        };
    }
};
