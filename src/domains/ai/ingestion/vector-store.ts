
import { DocumentChunk } from './document-processor';

export class InMemoryVectorStore {
    private store: DocumentChunk[] = [];

    /**
     * Adds chunks to the store.
     * In a real system, this would calculate and store embeddings.
     */
    async addDocuments(chunks: DocumentChunk[]): Promise<void> {
        this.store.push(...chunks);
        console.log(`[VectorStore] Added ${chunks.length} chunks. Total: ${this.store.length}`);
    }

    /**
     * Finds relevant chunks based on a query.
     * MOCK: Performs a simple text search (keyword match) simulation since we don't have embeddings.
     */
    async search(query: string, limit: number = 3): Promise<DocumentChunk[]> {
        const terms = query.toLowerCase().split(' ').filter(t => t.length > 3);
        
        const scored = this.store.map(chunk => {
            let score = 0;
            const contentLower = chunk.content.toLowerCase();
            terms.forEach(term => {
                if (contentLower.includes(term)) score += 1;
            });
            return { chunk, score };
        });

        // Filter valid matches and sort
        const results = scored
            .filter(r => r.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, limit)
            .map(r => r.chunk);

        console.log(`[VectorStore] Search for "${query}" found ${results.length} matches.`);
        return results;
    }
    
    debug() {
        return this.store;
    }
}

// Singleton for app-wide access in mock mode
export const GlobalVectorStore = new InMemoryVectorStore();
