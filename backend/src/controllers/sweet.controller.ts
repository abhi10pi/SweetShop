import { Request, Response } from 'express';
import { SweetService } from '../services/sweet.service';
import { z } from 'zod';

const createSweetSchema = z.object({
  name: z.string().min(1),
  category: z.string().min(1),
  price: z.number().positive(),
  quantity: z.number().int().min(0),
  description: z.string().optional(),
  imageUrl: z.string().url().optional()
});

const updateSweetSchema = createSweetSchema.partial();

const purchaseSchema = z.object({
  quantity: z.number().int().positive()
});

const restockSchema = z.object({
  quantity: z.number().int().positive()
});

export class SweetController {
  private sweetService = new SweetService();

  createSweet = async (req: Request, res: Response) => {
    try {
      const validatedData = createSweetSchema.parse(req.body);
      const sweet = await this.sweetService.createSweet(validatedData);
      
      res.status(201).json({
        message: 'Sweet created successfully',
        sweet
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: 'Validation failed', details: error.errors });
      }
      res.status(400).json({ error: (error as Error).message });
    }
  };

  getAllSweets = async (req: Request, res: Response) => {
    try {
      const sweets = await this.sweetService.getAllSweets();
      res.json({ sweets });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  };

  getSweetById = async (req: Request, res: Response) => {
    try {
      const sweet = await this.sweetService.getSweetById(req.params.id);
      res.json({ sweet });
    } catch (error) {
      res.status(404).json({ error: (error as Error).message });
    }
  };

  updateSweet = async (req: Request, res: Response) => {
    try {
      const validatedData = updateSweetSchema.parse(req.body);
      const sweet = await this.sweetService.updateSweet(req.params.id, validatedData);
      
      res.json({
        message: 'Sweet updated successfully',
        sweet
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: 'Validation failed', details: error.errors });
      }
      res.status(400).json({ error: (error as Error).message });
    }
  };

  deleteSweet = async (req: Request, res: Response) => {
    try {
      await this.sweetService.deleteSweet(req.params.id);
      res.json({ message: 'Sweet deleted successfully' });
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  };

  searchSweets = async (req: Request, res: Response) => {
    try {
      const { q, category, minPrice, maxPrice } = req.query;
      
      const sweets = await this.sweetService.searchSweets(
        q as string,
        category as string,
        minPrice ? parseFloat(minPrice as string) : undefined,
        maxPrice ? parseFloat(maxPrice as string) : undefined
      );
      
      res.json({ sweets });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  };

  purchaseSweet = async (req: Request, res: Response) => {
    try {
      const { quantity } = purchaseSchema.parse(req.body);
      const sweet = await this.sweetService.purchaseSweet(req.params.id, quantity);
      
      res.json({
        message: 'Purchase successful',
        sweet
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: 'Validation failed', details: error.errors });
      }
      res.status(400).json({ error: (error as Error).message });
    }
  };

  restockSweet = async (req: Request, res: Response) => {
    try {
      const { quantity } = restockSchema.parse(req.body);
      const sweet = await this.sweetService.restockSweet(req.params.id, quantity);
      
      res.json({
        message: 'Restock successful',
        sweet
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: 'Validation failed', details: error.errors });
      }
      res.status(400).json({ error: (error as Error).message });
    }
  };
}