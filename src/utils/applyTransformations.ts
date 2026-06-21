export const applyTransformations = (
    input: string,
    transformations: ((input: string) => string)[]
): string => {
    return transformations.reduce((acc, fn) => fn(acc), input);
};