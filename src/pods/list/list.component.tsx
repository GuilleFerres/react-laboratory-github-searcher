import React from "react";
import * as vm from "@/pods/list/list.vm";
import { Member } from "./components/member/member.component";
import { Form } from "@/pods/list/components/form.component"; 

interface Props {
    members: vm.Member[];
    onSelect: (login: string) => void;
}
export const List: React.FC<Props> = (props ) => {
  const { members, onSelect } = props;  
  return (
    <div>
      <h1>List Component</h1>
      <table>
        <tbody>
          {members.map((member) => (
            <tr key={member.id}>
              <td>
                <Member member={member} onSelect={() => onSelect(member.login)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}