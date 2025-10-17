import fs from "node:fs"
import p from "node:path";

export async function getTestData(path?: string): Promise<string> {
    const data = await fs.promises.readFile(path ?? p.join(process.cwd(), 'text.txt'), { encoding: 'utf-8' })
    return data;
}