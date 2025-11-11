import React from "react";
import { Member } from "@/pods/list/list.vm";
import { getMemberByCompany, getMembers } from "@/pods/list/api/api";
import { List } from "@/pods/list/list.component";
import { Form } from "@/pods/list/components/form.component";
import { mapMembersFromApiToVm } from "@/pods/list/list.mappers";

interface Props {
  onSelect: (login: string) => void;
  onSearchChange?: (company: string) => void;
  initialCompany?: string;
}
export const ListPod: React.FC<Props> = (props) => {
  const { onSelect, onSearchChange, initialCompany = "" } = props;
  const [members, setMembers] = React.useState<Member[]>([]);
  const [searchCompany, setSearchCompany] = React.useState<string>(initialCompany);

  const handleSubmit = (value: string) => {
    setSearchCompany(value);
    if (onSearchChange) {
      onSearchChange(value);
    }
  };

  React.useEffect(() => {
    if (searchCompany) {
      getMemberByCompany(searchCompany).then(mapMembersFromApiToVm).then(setMembers);
    } else {
      getMembers().then(mapMembersFromApiToVm).then(setMembers);
    }
  }, [searchCompany]);

  return (
    <div>
      <Form onSubmit={(value) => handleSubmit(value)} />
      <h1 className="company-title">{searchCompany ? `Resultados para "${searchCompany.toUpperCase()}"` : "Resultados para 'LEMONCODE'"}</h1>
      <List members={members} onSelect={onSelect} />
    </div>
  );
};
