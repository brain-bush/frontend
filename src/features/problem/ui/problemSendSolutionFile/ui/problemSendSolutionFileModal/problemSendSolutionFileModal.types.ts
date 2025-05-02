import type { ModalProps } from 'antd';

export type ProblemSendSolutionFileModalProps = ModalProps & {
  onCancel: VoidFunction;
  onSendSolution: VoidFunction;
};
