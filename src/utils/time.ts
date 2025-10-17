

export async function sleep({ sec }: { sec: number }) {
    return new Promise((r) => setTimeout(r, Number(sec) * 1000));
}