import { Request, Response } from 'express';
import { PublicationStats } from '../models/PublicationStats';

export const getPublicationStats = async (req: Request, res: Response) => {
  try {
    const stats = await PublicationStats.find().sort({ sortOrder: 1 });
    res.json(stats);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createPublicationStats = async (req: Request, res: Response) => {
  try {
    const stat = new PublicationStats(req.body);
    await stat.save();
    res.status(201).json(stat);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updatePublicationStats = async (req: Request, res: Response) => {
  try {
    const stat = await PublicationStats.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!stat) return res.status(404).json({ error: 'Not found' });
    res.json(stat);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deletePublicationStats = async (req: Request, res: Response) => {
  try {
    const stat = await PublicationStats.findByIdAndDelete(req.params.id);
    if (!stat) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
