import { centralParkProject } from './projects/centralPark';
import { nimzZaheerabadProject } from './projects/nimzZaheerabad';

export const projectsData = [centralParkProject, nimzZaheerabadProject];

export { centralParkProject, nimzZaheerabadProject };

export const projectCategories = [
  { id: 'present', name: 'Present', description: 'Explore the current project collection and regional overviews.' },
  { id: 'future', name: 'Future', description: 'Discover upcoming projects as they are announced.' },
];
