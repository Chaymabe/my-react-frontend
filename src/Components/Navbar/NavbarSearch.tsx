import React from "react";
import { FiSearch } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

interface Props {
  searchValue: string;
  setSearchValue: (v: string) => void;
}

const NavbarSearch: React.FC<Props> = ({ searchValue, setSearchValue }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchValue)}`);
    }
  };

  return (
    <form className="search-container" onSubmit={handleSubmit}>
      <FiSearch className="search-icon" />
      <input
        type="text"
        value={searchValue}
        placeholder={t("navbar.searchPlaceholder")}
        aria-label={t("navbar.searchAriaLabel")}
        onChange={(e) => setSearchValue(e.target.value)}
      />
    </form>
  );
};

export default NavbarSearch;
