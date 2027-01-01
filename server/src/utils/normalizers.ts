const stringNormalizer = (value:string | undefined | null, valueToReplace: string) => {
    if (typeof value !== "string" || !value.trim()) {
        return typeof valueToReplace === "string"
            ? valueToReplace.trim().toLowerCase()
            : valueToReplace;
    }
    return value.trim().toLowerCase();
};

export { stringNormalizer };
