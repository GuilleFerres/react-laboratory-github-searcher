import React from "react";
import { useParams } from "react-router-dom";
import { MemberDetail } from "@/pods/detail/detail.vm";
import { Detail } from "@/pods/detail/detail.component";
import { getMemberDetail } from "@/pods/detail/api/api";
import { mapMemberDetailFromApiToVm } from "./detail.mappers";

interface Props {
  login: string;
}

export const DetailPod: React.FC<Props> = (props) => {
  const [member, setMember] = React.useState<MemberDetail>();
  const { login } = props;

  React.useEffect(() => {
    getMemberDetail(login).then(mapMemberDetailFromApiToVm).then(setMember);
  }, [login]);

  return member && <Detail member={member} />;
};
