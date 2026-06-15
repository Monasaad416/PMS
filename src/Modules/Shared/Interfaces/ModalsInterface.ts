import { ITask } from "./Taskinterface";

  export interface IDeleteConfirmationProps {
  showDelete: boolean;
  handleCloseDelete: () => void;
  deleteFunction: () => void;
  deletedItem: string; 
  name: string; 
}

export interface IViewTaskModalProps {
  showView: boolean;
  handleCloseView: () => void;
  task: ITask | undefined; 
}

export interface IActiveConfirmationProps {
  handelCloseconfirm: () => void;
  activeUser: () => void;
  loading: boolean;
  isActivated: boolean;
}