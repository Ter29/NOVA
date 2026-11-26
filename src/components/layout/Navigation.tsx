import './Navigation.css';
import { NavLink } from 'react-router';

interface NavigationProps {
  onNavigate?: () => void;
}
export const Navigation = ({onNavigate} : NavigationProps) => {
  return <nav>
    <ul className="navigation__list">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? 'sidebar__link sidebar__link--active'
                  : 'sidebar__link'
              }
              onClick={onNavigate}
            >
              NOVA
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/projects"
              className={({ isActive }) =>
                isActive
                  ? 'sidebar__link sidebar__link--active'
                  : 'sidebar__link'
              }
              onClick={onNavigate}
            >
              Projects
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/clients"
              className={({ isActive }) =>
                isActive
                  ? 'sidebar__link sidebar__link--active'
                  : 'sidebar__link'
              }
              onClick={onNavigate}
            >
              Clients
            </NavLink>
          </li>
        </ul>
      </nav>
}