import { redirect } from 'next/navigation';

/**
 * Bonus Route: Landing Live Preview
 * Opens the executive view directly.
 */
export default function LivePreviewPage() {
    redirect('/demo/executivo');
}
