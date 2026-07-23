export interface IconButtonProps {
  /** lucide-static icon slug, e.g. "arrow-left", "bell", "search" */
  icon: string;
  label: string;
  variant?: 'ghost' | 'solid';
  onClick?: () => void;
}
