const toNumber = (value: string | undefined | null, fallback: number): number => {
    if(value === undefined || value === null || !value?.trim()) return fallback;

    const parsed = Number(value);

    return Number.isInteger(parsed) &&
                parsed > 0 && parsed <= 65535 ?
                parsed : fallback;
}

export { toNumber }