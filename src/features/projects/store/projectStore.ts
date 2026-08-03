import { create } from 'zustand';
import { Project, ProjectPriority, ProjectStatus, ProjectWorkspaceTab } from '@/features/projects/types';

interface ProjectState {
  selectedProject: Project | null;
  activeTab: ProjectWorkspaceTab;
  viewMode: 'table' | 'card';
  searchKeyword: string;
  statusFilter: ProjectStatus | 'ALL';
  priorityFilter: ProjectPriority | 'ALL';
  page: number;
  pageSize: number;

  setSelectedProject: (project: Project | null) => void;
  setActiveTab: (tab: ProjectWorkspaceTab) => void;
  setViewMode: (mode: 'table' | 'card') => void;
  setSearchKeyword: (keyword: string) => void;
  setStatusFilter: (status: ProjectStatus | 'ALL') => void;
  setPriorityFilter: (priority: ProjectPriority | 'ALL') => void;
  setPage: (page: number) => void;
  setPageSize: (pageSize: number) => void;
  resetFilters: () => void;
}

export const useProjectStore = create<ProjectState>((set) => ({
  selectedProject: null,
  activeTab: 'overview',
  viewMode: 'table',
  searchKeyword: '',
  statusFilter: 'ALL',
  priorityFilter: 'ALL',
  page: 1,
  pageSize: 10,

  setSelectedProject: (project) => set({ selectedProject: project }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  setViewMode: (mode) => set({ viewMode: mode }),
  setSearchKeyword: (keyword) => set({ searchKeyword: keyword, page: 1 }),
  setStatusFilter: (status) => set({ statusFilter: status, page: 1 }),
  setPriorityFilter: (priority) => set({ priorityFilter: priority, page: 1 }),
  setPage: (page) => set({ page }),
  setPageSize: (pageSize) => set({ pageSize, page: 1 }),
  resetFilters: () =>
    set({
      searchKeyword: '',
      statusFilter: 'ALL',
      priorityFilter: 'ALL',
      page: 1,
    }),
}));
