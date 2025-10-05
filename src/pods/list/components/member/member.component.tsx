import React from "react";
import * as vm from "@/pods/list/list.vm";
import classes from "@/pods/list/components/member/member.component.module.css";

interface Props {
  member: vm.Member;
  onSelect: () => void;
}

export const Member: React.FC<Props> = (props) => {
  const { member, onSelect } = props;

  return (
    <div className={classes.memberCard}>
      <img 
        src={member.avatar_url} 
        alt={member.login} 
        className={classes.avatar}
      />
      <span className={classes.username}>{member.login}</span>
      <span className={classes.id}>{member.id}</span>
      <button 
        className={classes.detailButton}
        onClick={onSelect}
      >
        Ver detalle
      </button>
    </div>
  );
}
