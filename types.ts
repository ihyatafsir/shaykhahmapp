// ═══════════════════════════════════════════════════════════════
// TYPE DEFINITIONS - Shaykh Abdul Hakim Murad Lecture App
// ═══════════════════════════════════════════════════════════════

export interface Lecture {
    id: number;
    title: string;
    arabicTitle?: string;
    description: string;
    date: string;
    duration: number; // in minutes
    category: string;
    youtubeId: string;
    tags: string[];
}

export interface Category {
    id: string;
    name: string;
    arabicName?: string;
    pattern: string; // Type of Islamic pattern to display
    color: string;
}
