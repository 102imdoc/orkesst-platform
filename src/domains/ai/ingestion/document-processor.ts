
export interface DocumentChunk {
    id: string;
    content: string;
    metadata: {
        sourceId: string;
        sourceType: string;
        section?: string;
        page?: number;
    };
    embedding?: number[]; // Mock vector
}

export const DocumentProcessor = {
    /**
     * Normalizes text by removing excessive whitespace and artifacts.
     */
    normalize(text: string): string {
        return text
            .replace(/\s+/g, ' ')
            .replace(/[^\w\s\.,;:!?\-À-ÿ]/g, '') // Keep basic punctuation and pt-BR accents
            .trim();
    },

    /**
     * Splits text into semantic chunks.
     * Simple strategy: Split by paragraph or max token window.
     */
    chunkText(text: string, sourceId: string, options: { maxSize: number; overlap: number } = { maxSize: 500, overlap: 50 }): DocumentChunk[] {
        const normalized = this.normalize(text);
        const sentences = normalized.match(/[^.!?]+[.!?]+/g) || [normalized];
        
        const chunks: DocumentChunk[] = [];
        let currentChunk = '';
        
        sentences.forEach((sentence) => {
            if ((currentChunk.length + sentence.length) > options.maxSize) {
                // Push current chunk
                chunks.push({
                    id: `chk-${Date.now()}-${chunks.length}`,
                    content: currentChunk.trim(),
                    metadata: { sourceId, sourceType: 'TEXT_BLOB' }
                });
                // Start new with overlap (simplified: just start over)
                currentChunk = sentence;
            } else {
                currentChunk += ' ' + sentence;
            }
        });

        // Last chunk
        if (currentChunk.trim()) {
            chunks.push({
                id: `chk-${Date.now()}-${chunks.length}`,
                content: currentChunk.trim(),
                metadata: { sourceId, sourceType: 'TEXT_BLOB' }
            });
        }

        return chunks;
    }
};
