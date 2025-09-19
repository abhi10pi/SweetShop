import { Request, Response } from 'express';
export declare class SweetController {
    private sweetService;
    createSweet: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    getAllSweets: (req: Request, res: Response) => Promise<void>;
    getSweetById: (req: Request, res: Response) => Promise<void>;
    updateSweet: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    deleteSweet: (req: Request, res: Response) => Promise<void>;
    searchSweets: (req: Request, res: Response) => Promise<void>;
    purchaseSweet: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    restockSweet: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
}
