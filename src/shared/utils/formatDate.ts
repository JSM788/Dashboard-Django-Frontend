export const formatLastInteraction = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInDays === 0) {
        return "Hoy";
    } else if (diffInDays === 1) {
        return "Hace 1 día";
    } else {
        return `Hace ${diffInDays} días`;
    }
};