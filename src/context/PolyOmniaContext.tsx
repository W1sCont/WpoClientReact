import { createContext, useReducer, useEffect, type ReactNode, type Dispatch } from 'react';
import type { Project } from '../types/types';
import type { Action } from '../types/types';
import { polyOmniaReducer } from './polyOmniaReducer';

export const POLYOMNIA_KEY = "polyOmnia";

const initialProject: Project = {
    Users: [],
    Categories: [],
    Videos: [],
};

interface ContextType {
    project: Project;
    dispatch: Dispatch<Action>;
};

export const ProjectContext = createContext<ContextType>({} as ContextType);

const loadFromStorage = (): Project => {
    const data = localStorage.getItem(POLYOMNIA_KEY);
    return data ? JSON.parse(data) : initialProject;
};

export const ProjectProvider = ({ children }: { children: ReactNode }) => {
    const [state, dispatch] = useReducer(polyOmniaReducer, initialProject, loadFromStorage);

    useEffect(() => {
        localStorage.setItem(POLYOMNIA_KEY, JSON.stringify(state));
    }, [state]);

    return (
        <ProjectContext.Provider value={{ project: state, dispatch }}>
            {children}
        </ProjectContext.Provider>
    );
} 