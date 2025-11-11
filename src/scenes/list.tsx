import React from "react";
import { useNavigate } from "react-router-dom";
import { ListPod } from "@/pods/list";
import { routes } from "@/router";
import { useSearch } from "@/core";

export const ListScene: React.FC = () => {
  const navigate = useNavigate();
  const { searchCompany, setSearchCompany } = useSearch();
  
  const handleSelect = (login: string) => {
    navigate(routes.detail(login));
  };

  return (
    <ListPod 
      onSelect={handleSelect} 
      onSearchChange={setSearchCompany}
      initialCompany={searchCompany}
    />
  );
};
