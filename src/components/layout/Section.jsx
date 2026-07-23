import { cx } from '../../utils/cx';
import Container from './Container';
import styles from './Section.module.css';

function Section({ children, tone = 'page', as: Tag = 'section', ariaLabel }) {
  return (
    <Tag aria-label={ariaLabel} className={cx(styles.section, styles[tone])}>
      <Container>{children}</Container>
    </Tag>
  );
}

export default Section;
