import { Request, Response } from 'express';
import { Publication } from '../models/Publication';

export const getPublications = async (req: Request, res: Response) => {
  try {
    const publications = await Publication.find().sort({ sortOrder: 1 });
    res.json(publications);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createPublication = async (req: Request, res: Response) => {
  try {
    const publication = new Publication(req.body);
    await publication.save();
    res.status(201).json(publication);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updatePublication = async (req: Request, res: Response) => {
  try {
    const publication = await Publication.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!publication) return res.status(404).json({ error: 'Not found' });
    res.json(publication);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deletePublication = async (req: Request, res: Response) => {
  try {
    const publication = await Publication.findByIdAndDelete(req.params.id);
    if (!publication) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
