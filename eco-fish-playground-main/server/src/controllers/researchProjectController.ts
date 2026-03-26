import { Request, Response } from 'express';
import { ResearchProject } from '../models/ResearchProject';

export const getResearchProjects = async (req: Request, res: Response) => {
  try {
    const projects = await ResearchProject.find().sort({ sortOrder: 1 });
    res.json(projects);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createResearchProject = async (req: Request, res: Response) => {
  try {
    const project = new ResearchProject(req.body);
    await project.save();
    res.status(201).json(project);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateResearchProject = async (req: Request, res: Response) => {
  try {
    const project = await ResearchProject.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!project) return res.status(404).json({ error: 'Not found' });
    res.json(project);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteResearchProject = async (req: Request, res: Response) => {
  try {
    const project = await ResearchProject.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
