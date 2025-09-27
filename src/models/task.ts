export const TASK_KEY = "tasks";

// biome-ignore lint/style/noEnum: <sshhhh>
export enum TaskState {
  Creating = "creating",
  Created = "created",
}

export interface Task {
  id: string;
  title: string;
  concluded?: boolean;
  state?: TaskState;
}
