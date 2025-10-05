import React from "react";
import { Member } from "@/pods/list/list.vm";
import { getMemberByCompany, getMembers } from "@/pods/list/api/api";
import { List } from "@/pods/list/list.component";
import { Form } from "@/pods/list/components/form.component";
import { mapMembersFromApiToVm } from "@/pods/list/list.mappers";

interface Props {
  onSelect: (login: string) => void;
}
export const ListPod: React.FC<Props> = (props) => {
  const { onSelect } = props;
  const [members, setMembers] = React.useState<Member[]>([]);
  const [searchCompany, setSearchCompany] = React.useState<string>("");

  const handleSubmit = (value: string) => {
    setSearchCompany(value);
  }

  React.useEffect(() => {
    if (searchCompany) {
      getMemberByCompany(searchCompany).then(mapMembersFromApiToVm).then(setMembers);
    } else {
      getMembers().then(mapMembersFromApiToVm).then(setMembers);
    }
  }, [searchCompany]);

  React.useEffect(() => {
    getMembers().then(mapMembersFromApiToVm).then(setMembers);
  }, []);

  return (
    <div>
      <Form onSubmit={(value) => handleSubmit(value)} />
      <List members={members} onSelect={onSelect} />
    </div>
  );
};
