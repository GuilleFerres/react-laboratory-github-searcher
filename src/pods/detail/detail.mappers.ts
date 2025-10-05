import * as am from "@/pods/detail/api/api.model";
import * as vm from "@/pods/detail/detail.vm";

export const mapMemberDetailFromApiToVm = (member: am.MemberDetail): vm.MemberDetail => ({
  id: member.id,
  login: member.login,
  avatar_url: member.avatar_url,
  gravatar_id: member.gravatar_id,
  url: member.url,
  name: member.name,
  company: member.company,
  bio: member.bio,
});