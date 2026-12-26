export function isPastDate(date: Date): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
}

export function combineDateAndTime(date: Date, time: string): Date {
    const result = new Date(date);
    const [hours, minutes] = time.split(":").map(Number);
    result.setHours(hours, minutes);

    return result;
}
