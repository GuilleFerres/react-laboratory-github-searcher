import React, { createContext, useContext, useState, ReactNode } from 'react';

interface SearchContextType {
  searchCompany: string;
  setSearchCompany: (company: string) => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

interface SearchProviderProps {
  children: ReactNode;
}

export const SearchProvider: React.FC<SearchProviderProps> = ({ children }) => {
  const [searchCompany, setSearchCompany] = useState<string>("");

  const value = {
    searchCompany,
    setSearchCompany
  };

  return (
    <SearchContext.Provider value={value}>
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = (): SearchContextType => {
  const context = useContext(SearchContext);
  if (context === undefined) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
};