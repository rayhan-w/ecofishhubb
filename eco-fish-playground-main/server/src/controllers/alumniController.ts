import { Request, Response } from 'express';
import { Alumni } from '../models/Alumni';

export const getAlumni = async (req: Request, res: Response) => {
  try {
    const alumni = await Alumni.find().sort({ sortOrder: 1 });
    res.json(alumni);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createAlumni = async (req: Request, res: Response) => {
  try {
    const alumnus = new Alumni(req.body);
    await alumnus.save();
    res.status(201).json(alumnus);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateAlumni = async (req: Request, res: Response) => {
  try {
    const alumnus = await Alumni.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!alumnus) return res.status(404).json({ error: 'Not found' });
    res.json(alumnus);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteAlumni = async (req: Request, res: Response) => {
  try {
    const alumnus = await Alumni.findByIdAndDelete(req.params.id);
    if (!alumnus) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
