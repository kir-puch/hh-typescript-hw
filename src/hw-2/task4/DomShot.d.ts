type ImageFormat = "png" | "jpeg" | "webp";

interface DomShotOptions {
    scale?: number;
    backgroundColor?: string | null;
    quality?: number;
    format?: ImageFormat;
    useCORS?: boolean;
    width?: number;
    height?: number;
    offset?: { x: number; y: number };
    onClone?: (clone: HTMLElement) => void;
}

declare const DomShot: {
    capture(element: HTMLElement, options?: DomShotOptions): Promise<string>;

    download(element: HTMLElement, filename: string, options?: DomShotOptions): Promise<void>;

    getSupportedFormats(): ImageFormat[];

    version: string;
};

export default DomShot;