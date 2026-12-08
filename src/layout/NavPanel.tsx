import { ArrowLink } from '../components/Button';
import { FeatureIcon, SquircleArrow } from '../components/icons';
import { Img } from '../components/Img';
import type { NavColumn, NavPanel } from '../content/site';

function Column({ column }: { column: NavColumn }) {
  const classes = ['nav-col', column.line && 'nav-col--line'];

  if (column.kind === 'features') {
    classes.push('nav-col--wide', 'nav-col--features');
    return (
      <div className={classes.filter(Boolean).join(' ')}>
        <div className="heading-xs">{column.title}</div>
        <div className="nav-features">
          {column.items.map((item) => (
            <a key={item.label} href={item.href}>
              <FeatureIcon name={item.icon} />
              <span className="label">{item.label}</span>
            </a>
          ))}
        </div>
      </div>
    );
  }

  if (column.kind === 'card') {
    return (
      <div className={classes.filter(Boolean).join(' ')}>
        <div className="heading-xs">{column.title}</div>
        <a href={column.cta.href} className="nav-card hover-parent">
          <div className="nav-card__media">
            <Img photo={column.photo} widths={[145, 290, 435]} ratio={145 / 155} sizes="145px" />
          </div>
          <div className="nav-card__text">
            <p className="text-sm leading-normal">{column.text}</p>
            <ArrowLink as="span">{column.cta.label}</ArrowLink>
          </div>
        </a>
      </div>
    );
  }

  if (column.wide) classes.push('nav-col--wide');
  return (
    <div className={`${classes.filter(Boolean).join(' ')} tone-${column.tone}`}>
      <div className="heading-xs">{column.title}</div>
      {column.intro && <p className="nav-col__intro">{column.intro}</p>}
      <ul className="nav-links">
        {column.links.map((link) => (
          <li key={link.label}>
            <a href={link.href}>
              <SquircleArrow className="btn-icon" />
              <span className="label">{link.label}</span>
              {link.description && <span className="desc">{link.description}</span>}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function NavPanelContent({ panel }: { panel: NavPanel }) {
  return (
    <div className="nav-panel__content">
      {panel.columns.map((column) => (
        <Column key={column.title} column={column} />
      ))}
    </div>
  );
}
