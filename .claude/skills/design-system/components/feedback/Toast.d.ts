export interface ToastProps {
  tone?: 'success' | 'error' | 'info';
  message: string;
  onClose?: () => void;
}
