import React from "react";
import { Link } from "react-router-dom";
import { routes } from "@/router";
import { MemberDetail } from "@/pods/detail/detail.vm";
import classes from "@/pods/detail/detail.component.module.css";


interface Props {
  member: MemberDetail;
}

export const Detail: React.FC<Props> = (props) => {
  const { member } = props;
  return (
    <>
    <div className={classes.detailContainer}>
      <img src={member.avatar_url} alt={member.login} width={100} height={100} className={classes.avatar} />
      <div className={classes.infoContainer}>
        <h2>User: {member.id}</h2>
        <p><span className={classes.label}>id:</span> {member.id}</p>
        <p><span className={classes.label}>login:</span> {member.login}</p>
        <p><span className={classes.label}>name:</span> {member.name}</p>
        <p><span className={classes.label}>company:</span> {member.company}</p>
        <p><span className={classes.label}>bio:</span> {member.bio}</p>
        <Link to={routes.root}>
            <button
              type="button" 
              className="button"
            >
              ← Volver a la lista
            </button>
        </Link>
      </div>

    </div>
    </>
  );
};
