interface HeaderProps {
  onMenuOpen: () => void;
}

export const Header = ({onMenuOpen} : HeaderProps) => {
  return <header className="header">
    Панель керування
    <button className="header__menu-button" type="button" onClick={onMenuOpen}>Open menu</button>
  </header>;
};
