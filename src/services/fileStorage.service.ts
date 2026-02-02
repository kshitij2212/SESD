import * as fs from "fs";
import * as path from "path";

class FileStorageService {
    private filePath: string;

    constructor(fileName: string) {
        this.filePath = path.join(__dirname, "../../data", fileName);
        this.ensureFileExists();
    }

    private ensureFileExists(): void {
        const dir = path.dirname(this.filePath);

        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        if (!fs.existsSync(this.filePath)) {
            fs.writeFileSync(this.filePath, JSON.stringify([], null, 2), "utf-8");
        }
    }

    public read<T>(): T[] {
        try {
            const data = fs.readFileSync(this.filePath, "utf-8");
            return JSON.parse(data) as T[];
        } catch (error) {
            console.error("Error reading file:", error);
            return [];
        }
    }

    public write<T>(data: T[]): void {
        try {
            fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2), "utf-8");
        } catch (error) {
            console.error("Error writing file:", error);
            throw new Error("Failed to write data to storage");
        }
    }
}

export default FileStorageService;
