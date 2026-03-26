import { Request, Response } from 'express';
import { Collaborator } from '../models/Collaborator';

export const getCollaborators = async (req: Request, res: Response) => {
  try {
    const collaborators = await Collaborator.find().sort({ sortOrder: 1 });
    res.json(collaborators);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createCollaborator = async (req: Request, res: Response) => {
  try {
    const collaborator = new Collaborator(req.body);
    await collaborator.save();
    res.status(201).json(collaborator);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateCollaborator = async (req: Request, res: Response) => {
  try {
    const collaborator = await Collaborator.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!collaborator) return res.status(404).json({ error: 'Not found' });
    res.json(collaborator);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteCollaborator = async (req: Request, res: Response) => {
  try {
    const collaborator = await Collaborator.findByIdAndDelete(req.params.id);
    if (!collaborator) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
