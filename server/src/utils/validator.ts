
const validator = (
    entity: string | undefined | null, 
    container: readonly string[], 
    replaceMissingEntity: string, 
    requiredEntity: string
): string => {
    if (!Array.isArray(container) || container.length === 0) {
        throw new Error(`${requiredEntity || "Container"} options must be a non-empty array`);
    }

    const normalizedEntity = String(entity ?? "").trim().toLowerCase();
    const newContainer = container.map((item) =>
        String(item ?? "").trim().toLowerCase()
    );

    if (!normalizedEntity) {
        return replaceMissingEntity;
    }

    if (!newContainer.includes(normalizedEntity)) {
        throw new Error(`${requiredEntity} must be one of ${container.join(", ")}`);
    }

    return normalizedEntity;
};

export { validator };
