import { cx } from '../../utils/cx';
import styles from './Button.module.css';

function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  type = 'button',
  as: Tag = 'button',
  className,
  children,
  onClick,
  ...rest
}) {
  const isNativeButton = Tag === 'button';

  return (
    <Tag
      type={isNativeButton ? type : undefined}
      disabled={isNativeButton ? disabled : undefined}
      aria-disabled={!isNativeButton && disabled ? true : undefined}
      onClick={onClick}
      className={cx(styles.button, styles[variant], styles[size], className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export default Button;
