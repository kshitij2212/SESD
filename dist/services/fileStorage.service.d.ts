declare class FileStorageService {
    private filePath;
    constructor(fileName: string);
    private ensureFileExists;
    read<T>(): T[];
    write<T>(data: T[]): void;
}
export default FileStorageService;
//# sourceMappingURL=fileStorage.service.d.ts.map