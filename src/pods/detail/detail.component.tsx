import React from "react";
import { Link } from "react-router-dom";
import { routes } from "@/router";
import { MemberDetail } from "@/pods/detail/detail.vm";


interface Props {
  member: MemberDetail;
}

export const Detail: React.FC<Props> = (props) => {
  const { member } = props;
  return (
    <>
    <img src={member.avatar_url} alt={member.login} width={100} height={100} />
    <div>
      <h1>Detail Component</h1>
      <h2>User id: {member.id}</h2>
      <p>id: {member.id}</p>
      <p>login: {member.login}</p>
      <p>name: {member.name}</p>
      <p>company: {member.company}</p>
      <p>bio: {member.bio}</p>
      <Link to={routes.root}>
          <button
            type="button" 
            className="button"
          >
            ← Volver a la lista
          </button>
      </Link>
    </div>
    </>
  );
};
